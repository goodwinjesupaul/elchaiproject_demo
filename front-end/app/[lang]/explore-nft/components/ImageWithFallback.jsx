"use client";

import React, { useState } from 'react';
import Image from 'next/image';

const ImageWithFallback = ({ 
  src, 
  alt, 
  fallbackSrc = "/placeholder-nft.svg", // Use our custom NFT placeholder
  className = "", 
  fill = false,
  sizes = "",
  width,
  height,
  ...props 
}) => {
  const [imgSrc, setImgSrc] = useState(src);
  const [hasError, setHasError] = useState(false);

  // Handle image load error
  const handleError = () => {
    if (!hasError) {
      setHasError(true);
      setImgSrc(fallbackSrc);
    }
  };

  // If no src provided, use fallback immediately
  if (!src || src === "") {
    return (
      <div className={`bg-[#2a2a2a] flex items-center justify-center ${className}`}>
        <div className="text-white/40 text-sm">No Image</div>
      </div>
    );
  }

  // If using fill prop
  if (fill) {
    return (
      <Image
        src={imgSrc}
        alt={alt || "Image"}
        fill
        className={className}
        sizes={sizes}
        onError={handleError}
        {...props}
      />
    );
  }

  // If using width/height props
  return (
    <Image
      src={imgSrc}
      alt={alt || "Image"}
      width={width}
      height={height}
      className={className}
      onError={handleError}
      {...props}
    />
  );
};

export default ImageWithFallback;
