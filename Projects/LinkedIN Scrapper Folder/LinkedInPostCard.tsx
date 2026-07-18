"use client";

import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import Image from 'next/image';
import { ThumbsUp, MessageCircle, Share2, ExternalLink, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { Fredoka } from 'next/font/google';

const fredoka = Fredoka({ subsets: ['latin'] });

export interface LinkedInPostData {
  id: string;
  url: string;
  author: {
    name: string;
    title: string;
    avatar: string;
  };
  content: {
    text: string;
    html: string;
    images: string[];
  };
  stats: {
    likes: number;
    comments: number;
  };
  timeAgo: string;
}

export function LinkedInPostCard({ post }: { post: LinkedInPostData }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
  }, []);

  // Helper to determine text truncation
  const MAX_LENGTH = 150;
  const isLongText = post.content.text.length > MAX_LENGTH;
  
  const isInstagram = post.url.includes('instagram.com');
  const accentColor = isInstagram ? '#E1306C' : '#0a66c2';
  const hoverBorder = isInstagram ? 'hover:border-[#E1306C]/50' : 'hover:border-[#0a66c2]/50';
  
  // Format the text content cleanly (replace newlines with <br /> for rendering)
  const formattedText = post.content.text
    .split('\n')
    .map((line, i) => (
      <React.Fragment key={i}>
        {line}
        <br />
      </React.Fragment>
    ));

  return (
    <div className={`flex-shrink-0 w-[85vw] md:w-[340px] md:snap-center rounded-xl bg-white/[0.03] border border-white/10 shadow-[0_10px_30px_rgba(0,0,0,0.5)] backdrop-blur-md overflow-hidden transition-all duration-300 group flex flex-col h-fit ${hoverBorder}`}>
      
      {/* Header */}
      <div className="flex items-center p-3 pb-2">
        <a href={post.url} target="_blank" rel="noreferrer" className="relative w-10 h-10 rounded-full overflow-hidden flex-shrink-0 border border-white/20">
          {post.author.avatar ? (
            <Image 
              src={post.author.avatar} 
              alt={post.author.name}
              fill
              className="object-cover"
              unoptimized
            />
          ) : (
            <div className="w-full h-full bg-[#d2542a]/20 flex items-center justify-center text-white/50">
              {post.author.name.charAt(0)}
            </div>
          )}
        </a>
        <div className="ml-3 flex-1 min-w-0">
          <a href={post.url} target="_blank" rel="noreferrer" className="block hover:underline truncate">
            <h4 className="text-sm font-semibold text-white truncate">{post.author.name}</h4>
          </a>
          <p className="text-[11px] text-white/50 truncate leading-tight mt-0.5">{post.author.title}</p>
          <span className="text-[10px] text-white/40 block mt-0.5">{post.timeAgo || 'Recent'} • 🌎</span>
        </div>
        
        {/* Platform Logo */}
        <a href={post.url} target="_blank" rel="noreferrer" className="self-start mt-1 bg-white rounded-[4px] p-0.5 overflow-hidden flex items-center justify-center w-[20px] h-[20px]">
          {isInstagram ? (
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#E1306C" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
              <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
            </svg>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="#0a66c2"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
          )}
        </a>
      </div>

      {/* Content */}
      <div className="px-3 py-2 text-sm text-white/80 font-light flex-shrink-0 flex flex-col">
        <div className={`relative pr-2 ${!isExpanded && isLongText ? 'line-clamp-4' : ''}`}>
          {formattedText}
        </div>
        {isLongText && (
          <button 
            onClick={() => setIsExpanded(!isExpanded)}
            className="text-white/60 hover:text-white mt-1 text-sm font-medium transition-colors text-left"
          >
            {isExpanded ? 'See less' : '...see more'}
          </button>
        )}
      </div>

      {/* Images Grid */}
      {post.content.images && post.content.images.length > 0 && (
        <div className="mt-1 bg-black/40 w-full overflow-hidden flex-shrink-0 relative">
          {post.content.images.length === 1 && (
            <div onClick={() => setLightboxIndex(0)} className="flex w-full justify-center items-center cursor-pointer">
              <img 
                src={post.content.images[0]} 
                alt="Post Image" 
                className="w-full h-auto object-contain"
              />
            </div>
          )}
          {post.content.images.length === 2 && (
            <div className="flex h-[280px] w-full gap-0.5">
              {post.content.images.map((img, i) => (
                <div key={i} onClick={() => setLightboxIndex(i)} className="relative flex-1 h-full cursor-pointer bg-black/20">
                  <Image src={img} alt={`Post Image ${i}`} fill className="object-cover" unoptimized/>
                </div>
              ))}
            </div>
          )}
          {post.content.images.length >= 3 && (
            <div className="grid grid-cols-2 grid-rows-2 h-[280px] w-full gap-0.5">
              <div onClick={() => setLightboxIndex(0)} className="relative col-span-2 row-span-1 h-full cursor-pointer bg-black/20">
                <Image src={post.content.images[0]} alt="Post Image 0" fill className="object-cover" unoptimized/>
              </div>
              <div onClick={() => setLightboxIndex(1)} className="relative col-span-1 row-span-1 h-full cursor-pointer bg-black/20">
                <Image src={post.content.images[1]} alt="Post Image 1" fill className="object-cover" unoptimized/>
              </div>
              <div onClick={() => setLightboxIndex(2)} className="relative col-span-1 row-span-1 h-full cursor-pointer bg-black/20">
                <Image src={post.content.images[2]} alt="Post Image 2" fill className="object-cover" unoptimized/>
                {post.content.images.length > 3 && (
                  <div className="absolute inset-0 bg-black/60 flex items-center justify-center backdrop-blur-sm">
                    <span className="text-white font-medium text-lg">+{post.content.images.length - 3}</span>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Stats */}
      <div className="px-4 py-2 flex items-center justify-between text-xs text-white/50 border-b border-white/5 flex-shrink-0">
        <div className="flex items-center gap-1">
          <div className="p-0.5 rounded-full flex items-center justify-center" style={{ backgroundColor: accentColor }}>
            <ThumbsUp size={8} className="text-white fill-white" />
          </div>
          <span>{post.stats.likes}</span>
        </div>
        <span>{post.stats.comments} comments</span>
      </div>

      {/* Actions */}
      <div className="flex items-center justify-between md:justify-around py-2 px-1 md:px-2 flex-shrink-0">
        <a href={post.url} target="_blank" rel="noreferrer" className="flex items-center gap-1 md:gap-2 text-white/60 hover:text-white hover:bg-white/5 px-2 md:px-4 py-2 rounded-md transition-colors text-[11px] md:text-sm font-medium">
          <ThumbsUp size={16} />
          Like
        </a>
        <a href={post.url} target="_blank" rel="noreferrer" className="flex items-center gap-1 md:gap-2 text-white/60 hover:text-white hover:bg-white/5 px-2 md:px-4 py-2 rounded-md transition-colors text-[11px] md:text-sm font-medium">
          <MessageCircle size={16} />
          Comment
        </a>
        <a href={post.url} target="_blank" rel="noreferrer" className="flex items-center gap-1 md:gap-2 text-white/60 hover:text-white hover:bg-white/5 px-2 md:px-4 py-2 rounded-md transition-colors text-[11px] md:text-sm font-medium">
          <ExternalLink size={16} />
          View
        </a>
      </div>

      {/* Lightbox */}
      {mounted && lightboxIndex !== null && post.content.images && createPortal(
        <div 
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 backdrop-blur-xl touch-none"
          onClick={() => setLightboxIndex(null)}
        >
          <button 
            onClick={(e) => { e.stopPropagation(); setLightboxIndex(null); }}
            className="absolute top-4 right-4 md:top-6 md:right-6 p-2 md:p-3 bg-white/10 hover:bg-white/20 rounded-full text-white transition-colors z-[110]"
          >
            <X size={24} />
          </button>
          
          {post.content.images.length > 1 && (
            <button 
              onClick={(e) => { e.stopPropagation(); setLightboxIndex((prev) => (prev! > 0 ? prev! - 1 : post.content.images.length - 1)); }}
              className="absolute left-2 md:left-6 top-1/2 -translate-y-1/2 p-2 md:p-4 bg-white/10 hover:bg-white/20 rounded-full text-white transition-colors z-[110]"
            >
              <ChevronLeft size={24} className="md:w-8 md:h-8" />
            </button>
          )}

          <div 
            className="relative w-full max-w-5xl h-[70vh] md:h-[80vh] px-12 md:px-24"
            onClick={(e) => e.stopPropagation()}
          >
            <Image 
              src={post.content.images[lightboxIndex]}
              alt={`Lightbox Image ${lightboxIndex}`}
              fill
              className="object-contain"
              unoptimized
            />
          </div>

          {post.content.images.length > 1 && (
            <button 
              onClick={(e) => { e.stopPropagation(); setLightboxIndex((prev) => (prev! < post.content.images.length - 1 ? prev! + 1 : 0)); }}
              className="absolute right-2 md:right-6 top-1/2 -translate-y-1/2 p-2 md:p-4 bg-white/10 hover:bg-white/20 rounded-full text-white transition-colors z-[110]"
            >
              <ChevronRight size={24} className="md:w-8 md:h-8" />
            </button>
          )}

          {post.content.images.length > 1 && (
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-2 px-4 py-2 bg-black/50 rounded-full backdrop-blur-md z-[110]">
              {post.content.images.map((_, i) => (
                <div 
                  key={i} 
                  className={`w-2 h-2 rounded-full transition-colors ${i === lightboxIndex ? 'bg-[#d2542a]' : 'bg-white/30'}`} 
                />
              ))}
            </div>
          )}
        </div>,
        document.body
      )}
    </div>
  );
}
