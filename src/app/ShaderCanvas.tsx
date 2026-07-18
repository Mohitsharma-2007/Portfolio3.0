"use client";

import { useEffect, useRef } from "react";
import type { MutableRefObject } from "react";

const vertexSource = `#version 300 es
precision highp float;

void main() {
  vec2 position = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
  gl_Position = vec4(position * 2.0 - 1.0, 0.0, 1.0);
}`;

const fragmentSource = `#version 300 es
precision highp float;

uniform vec2 uResolution;
uniform vec2 uPointer;
uniform float uTime;
uniform float uScroll;
uniform float uVelocity;

out vec4 outColor;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
             mix(hash(i + vec2(0.0, 1.0)), hash(i + 1.0), f.x), f.y);
}

float fbm(vec2 p) {
  float value = 0.0;
  float amplitude = 0.5;
  mat2 rotation = mat2(0.8, -0.6, 0.6, 0.8);
  for (int i = 0; i < 5; i++) {
    value += amplitude * noise(p);
    p = rotation * p * 2.03 + 7.1;
    amplitude *= 0.5;
  }
  return value;
}

float bayer4(vec2 pixel) {
  vec2 a = floor(mod(pixel, 2.0));
  vec2 b = floor(mod(floor(pixel * 0.5), 2.0));
  return (a.x + a.y * 2.0 + b.x * 4.0 + b.y * 8.0) / 16.0;
}

void main() {
  vec2 frag = gl_FragCoord.xy;
  vec2 uv = (frag * 2.0 - uResolution) / min(uResolution.x, uResolution.y);
  vec2 pointer = (uPointer * 2.0 - 1.0) * vec2(uResolution.x / uResolution.y, 1.0);

  float speed = min(abs(uVelocity) * 0.0015, 1.0);
  float time = uTime * (0.07 + speed * 0.12);
  vec2 flow = uv * (1.25 + uScroll * 1.15);
  flow.x += sin(flow.y * 2.4 + time * 3.0) * (0.11 + speed * 0.14);
  flow.y += cos(flow.x * 1.8 - time * 2.0) * 0.08;

  float field = fbm(flow * 2.1 + vec2(time, -time * 0.7));
  field += fbm(flow * 4.4 - vec2(time * 0.35, time)) * 0.34;

  float pointerWave = exp(-3.4 * distance(uv, pointer)) * 0.42;
  float horizon = exp(-3.2 * abs(uv.y + 0.08 + sin(uv.x * 2.0 + time) * 0.07));
  float signal = smoothstep(0.24, 0.78, field + pointerWave + horizon * 0.52);

  float scan = 0.84 + 0.16 * sin(frag.y * 0.72 + uTime * 2.0);
  float threshold = bayer4(floor(frag / 2.0));
  float dithered = step(threshold, clamp(signal * scan * 1.24, 0.0, 1.0));

  vec3 background = vec3(0.018, 0.022, 0.019);
  vec3 acid = vec3(0.70, 1.0, 0.20);
  vec3 cold = vec3(0.15, 0.70, 0.72);
  vec3 ink = mix(acid, cold, smoothstep(-0.6, 0.8, uv.x + field * 0.3));
  float edgeFade = smoothstep(1.55, 0.28, length(uv * vec2(0.72, 0.9)));
  vec3 color = mix(background, ink, dithered * (0.22 + signal * 0.82) * edgeFade);
  color += ink * (0.08 + field * 0.28) * edgeFade;

  float gridX = step(0.975, fract((uv.x + time * 0.03) * 24.0));
  float gridY = step(0.985, fract((uv.y - time * 0.02) * 18.0));
  color += ink * (gridX + gridY) * 0.045 * edgeFade;

  outColor = vec4(color, 1.0);
}`;

function compile(gl: WebGL2RenderingContext, type: number, source: string) {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    console.error(gl.getShaderInfoLog(shader));
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

export default function ShaderCanvas({
  progress,
  velocity,
}: {
  progress: MutableRefObject<number>;
  velocity: MutableRefObject<number>;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const gl = canvas.getContext("webgl2", { antialias: false, powerPreference: "high-performance" });
    if (!gl) {
      canvas.dataset.webgl = "unavailable";
      return;
    }

    const vertex = compile(gl, gl.VERTEX_SHADER, vertexSource);
    const fragment = compile(gl, gl.FRAGMENT_SHADER, fragmentSource);
    const program = gl.createProgram();
    if (!vertex || !fragment || !program) return;
    gl.attachShader(program, vertex);
    gl.attachShader(program, fragment);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      console.error(gl.getProgramInfoLog(program));
      return;
    }

    const resolutionLocation = gl.getUniformLocation(program, "uResolution");
    const pointerLocation = gl.getUniformLocation(program, "uPointer");
    const timeLocation = gl.getUniformLocation(program, "uTime");
    const scrollLocation = gl.getUniformLocation(program, "uScroll");
    const velocityLocation = gl.getUniformLocation(program, "uVelocity");
    const pointer = { x: 0.65, y: 0.45 };
    const targetPointer = { ...pointer };
    const startedAt = performance.now();
    let frame = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio, 1.5);
      const width = Math.round(canvas.clientWidth * dpr);
      const height = Math.round(canvas.clientHeight * dpr);
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
        gl.viewport(0, 0, width, height);
      }
    };
    const handlePointer = (event: PointerEvent) => {
      targetPointer.x = event.clientX / window.innerWidth;
      targetPointer.y = 1 - event.clientY / window.innerHeight;
    };
    const render = (now: number) => {
      resize();
      pointer.x += (targetPointer.x - pointer.x) * 0.045;
      pointer.y += (targetPointer.y - pointer.y) * 0.045;
      gl.useProgram(program);
      gl.uniform2f(resolutionLocation, canvas.width, canvas.height);
      gl.uniform2f(pointerLocation, pointer.x, pointer.y);
      gl.uniform1f(timeLocation, (now - startedAt) / 1000);
      gl.uniform1f(scrollLocation, progress.current);
      gl.uniform1f(velocityLocation, velocity.current);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      frame = requestAnimationFrame(render);
    };

    window.addEventListener("pointermove", handlePointer, { passive: true });
    frame = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", handlePointer);
      gl.deleteProgram(program);
      gl.deleteShader(vertex);
      gl.deleteShader(fragment);
    };
  }, [progress, velocity]);

  return <canvas ref={canvasRef} className="shader-canvas" aria-hidden="true" />;
}
