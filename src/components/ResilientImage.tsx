import { useState } from 'react';
import { Compass } from 'lucide-react';

interface ResilientImageProps {
  src?: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  aspectClass?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackTitle,
  aspectClass = 'aspect-[4/3]',
}: ResilientImageProps) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className={`relative overflow-hidden bg-gradient-to-br from-[#0369A1] via-[#0369A1] to-[#38BDF8] flex flex-col items-center justify-center p-6 text-center text-white ${aspectClass} ${className}`}
        role="img"
        aria-label={alt}
      >
        <div
          className="absolute inset-0 opacity-15"
          style={{
            backgroundImage:
              'radial-gradient(circle at 20% 20%, rgba(255,255,255,0.45) 0%, transparent 45%), radial-gradient(circle at 80% 80%, rgba(255,255,255,0.35) 0%, transparent 40%)',
          }}
        />
        <Compass className="w-8 h-8 mb-3 opacity-80 relative z-10" strokeWidth={1.5} aria-hidden="true" />
        {fallbackTitle && (
          <p className="relative z-10 font-editorial text-sm sm:text-base font-medium leading-snug max-w-[220px] opacity-95">
            {fallbackTitle}
          </p>
        )}
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#E0F2FE] ${aspectClass} ${className}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className="w-full h-full object-cover"
        loading="lazy"
      />
    </div>
  );
}
