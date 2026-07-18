# Horrid Henery Portfolio — Rebuild Plan

## Goal

Rebuild the portfolio from the beginning as a clean, content-first experience based on the real information and projects published on `horridhenery.dev`.

The new version will use one meaningful shader-led hero, restrained ASCII and dither treatments, scroll-reactive GSAP motion, and an interactive portfolio footer. It will not use arbitrary floating Three.js geometry, decorative 3D shapes, image-layer fake 3D, or crowded card layouts.

## Creative Direction

- Simple, editorial, and deliberate.
- Dark or neutral canvas with one controlled accent system.
- Typography and project content remain the visual hierarchy.
- One purposeful real-time shader in the hero instead of unrelated 3D objects.
- ASCII art and dithering used as a visual identity layer, not as constant noise.
- Motion should communicate navigation, progression, and hierarchy.
- Inspiration may come from Awwwards-level portfolio patterns, but the result must remain original and specific to Horrid Henery.

## Page Structure

### 1. Navigation

- Compact fixed navigation.
- Horrid Henery name/mark.
- Work, About, and Contact anchors.
- Optional availability indicator only if it matches the source-site information.
- Minimal mobile menu with accessible keyboard and focus behavior.

### 2. Hero

- Immediately identify Horrid Henery and the actual professional role.
- Use the real introduction/tagline from `horridhenery.dev`, edited only for layout if necessary.
- Create one full-viewport custom GLSL shader treatment.
- The shader must have a visual idea connected to the portfolio identity, such as a dithered signal field, typographic displacement, scan field, or ASCII-derived texture.
- Shader uniforms react to scroll, pointer position, velocity, and viewport size.
- GSAP controls text entrance, shader transition states, and the handoff into the project list.
- Provide a static/reduced-motion fallback.

### 3. Selected Work / Project Archive

- Extract every project available on `horridhenery.dev`.
- Preserve the real project titles, descriptions, roles, years, technologies, credits, links, and media references when available.
- Present projects as a clean editorial list or full-width sequence rather than a grid of generic cards.
- Each project receives a distinct transition treatment while sharing one consistent system.
- Project media can receive dither or ASCII processing when it adds meaning, but project imagery should remain readable.
- Add hover and focus states that work without relying on hover alone.

### 4. About

- Use the real biography, services, experience, tools, location, and availability information from the source site.
- Keep the section concise and typographically strong.
- Add a controlled ASCII portrait or text-based visual only if an appropriate source asset exists.

### 5. Interactive Footer

- Build a large, memorable contact/footer transition inspired by strong contemporary portfolio endings.
- Possible interaction: oversized contact type displaced by pointer movement, velocity-reactive letter motion, ASCII character breakup, or a dithered reveal.
- Include the real email and social links from `horridhenery.dev`.
- Include back-to-top behavior, local time if relevant, and clear copyright information.
- The footer must still function fully with reduced motion and on touch devices.

## Motion System

### GSAP

- Lenis-driven smooth scrolling synchronized with GSAP ScrollTrigger.
- Hero text reveal using SplitText-style line/word segmentation implemented accessibly.
- Scroll-linked shader uniform timeline.
- Project title and metadata reveals.
- Pinned project transitions only where they improve storytelling.
- Velocity-aware skew/displacement kept subtle.
- Horizontal or masked transitions only when content remains easy to navigate.
- Footer typography interaction and final page transition.
- Full cleanup of timelines and ScrollTriggers inside React effects.

### ASCII and Dither

- Use the existing ASCII asset only after checking its content and relevance.
- Prefer real-time or code-native ASCII/dither effects over pre-rendered fake effects.
- Potential techniques:
  - GLSL Bayer dithering in the hero fragment shader.
  - ASCII character sampling for a portrait or project preview.
  - Ordered-dither masks during section transitions.
  - CSS/Canvas fallback for low-power devices.
- Do not apply the effect to every section.

## Technical Approach

- Keep Next.js 16 App Router conventions and read the relevant installed documentation before implementation.
- Keep the page shell server-rendered where practical.
- Isolate WebGL and browser-only animation inside focused client components.
- Use React Three Fiber only as the renderer for the intentional shader plane/field, not for decorative stock geometry.
- Use custom GLSL shaders rather than generic Drei showcase objects.
- Use GSAP + ScrollTrigger for the main motion system.
- Use Lenis for smooth scrolling.
- Use Vanta only if it can be justified in a secondary area without duplicating the main shader; otherwise remove it from the final runtime.
- Use React Bits patterns selectively by adapting source components to the site instead of stacking unrelated effects.
- Avoid remote font dependencies where possible; use local/system fonts or properly loaded Next fonts.

## Execution Phases

### Phase 1 — Restore and Audit

1. Remove the current experimental portfolio implementation created in the previous pass.
2. Preserve the original assets and any user-owned files.
3. Audit the existing project structure, dependencies, and source assets.
4. Read the relevant bundled Next.js 16 documentation.

### Phase 2 — Source-Site Content Inventory

1. Read all publicly available pages on `horridhenery.dev`.
2. Create a structured content inventory containing:
   - Name and role
   - Hero copy
   - Biography
   - Services and skills
   - Every project and its details
   - Contact information
   - Social links
   - Available images/video/assets
3. Identify missing or unclear information for the user to provide.
4. Do not invent project facts or personal details.

### Phase 3 — Visual Reference Study

1. Review relevant Awwwards portfolio references for:
   - Minimal project indexing
   - Shader-led hero composition
   - Scroll pacing
   - Interactive contact/footer patterns
2. Record principles, not copied layouts or assets.
3. Finalize a single visual system before implementation.

### Phase 4 — Foundation

1. Create the content/data model using the source-site inventory.
2. Build semantic page sections and responsive typography.
3. Establish color, spacing, grid, and accessibility tokens.
4. Verify the complete site works without WebGL or motion.

### Phase 5 — Hero Shader

1. Prototype one shader concept tied to the Horrid Henery identity.
2. Add ordered dithering/ASCII-inspired processing directly in GLSL.
3. Connect pointer, time, scroll progress, and scroll velocity uniforms.
4. Integrate hero typography and transition into the first project.
5. Add reduced-motion and WebGL failure fallbacks.

### Phase 6 — Project Storytelling

1. Render all real projects from the content model.
2. Build consistent project transitions with GSAP.
3. Add media loading, hover/focus states, and outbound links.
4. Test pacing on desktop, tablet, and mobile.

### Phase 7 — Interactive Footer

1. Build the large contact interaction.
2. Add pointer and scroll-velocity response.
3. Add ASCII/dither transformation if it remains readable.
4. Include all real contact and social information.

### Phase 8 — Quality Pass

1. Run ESLint, TypeScript, and the production build.
2. Test keyboard navigation, screen-reader labels, and reduced motion.
3. Check WebGL memory, frame rate, DPR limits, and mobile thermal cost.
4. Verify layouts at common desktop and mobile viewport sizes.
5. Remove effects that create clutter or do not support the content.

## What I Need From You

Most content will first be collected from `horridhenery.dev`. After that audit, your part will be limited to confirming or supplying anything that is not public or is outdated:

- Confirm whether all projects on the current site should be included or whether any should be hidden.
- Provide updated project links, credits, dates, or descriptions that are missing from the source site.
- Provide high-resolution project media when the public site only exposes compressed versions.
- Confirm the preferred contact email and social links.
- Confirm whether your current availability should be shown.
- Review the first hero shader prototype and choose between at most two focused variations.
- Replace any temporary copy only where you want a personal wording change.

## Acceptance Criteria

- The portfolio uses real Horrid Henery content and lists all approved projects.
- The hero has one custom, purposeful, scroll-reactive shader.
- There are no arbitrary floating 3D shapes or fake image-based 3D layers.
- ASCII and dither effects are code-native, legible, and selectively used.
- GSAP drives a coherent motion system rather than isolated gimmicks.
- The project list is clean and easy to scan.
- The footer has a distinctive interactive contact moment.
- The experience is responsive, accessible, and usable with reduced motion.
- The Next.js production build passes successfully.

## Approval Gate

No further implementation should begin until this plan is reviewed. Once approved, execution starts with Phase 1 and Phase 2: restoring the implementation and auditing `horridhenery.dev` for the complete content inventory.
