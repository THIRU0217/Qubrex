import { useState } from 'react';
import { Layers } from 'lucide-react';

interface CourseImageProps {
  src: string;
  alt: string;
  title: string;
  className?: string;
}

export default function CourseImage({ src, alt, title, className = '' }: CourseImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-slate-100 via-blue-50/70 to-slate-100 text-slate-700 p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Layers className="w-8 h-8 text-[#016FEA] mb-2" />
        <span className="text-sm font-semibold text-slate-800">{title}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
