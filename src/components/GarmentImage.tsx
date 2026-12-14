import React, { useState } from 'react';
import { Shirt } from 'lucide-react';
import { ClothingCategory } from '../types/wasl';

interface GarmentImageProps {
  src?: string;
  alt: string;
  category: ClothingCategory;
  className?: string;
}

export const GarmentImage: React.FC<GarmentImageProps> = ({
  src,
  alt,
  category,
  className = '',
}) => {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#EEF3EF] to-[#DCE7DF] text-[#2E5D44] p-4 text-center ${className}`}
      >
        <Shirt className="w-8 h-8 mb-2 opacity-75" strokeWidth={1.6} />
        <span className="text-xs font-medium text-[#3B5446]">{category}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={`object-cover w-full h-full ${className}`}
    />
  );
};
