export const BRAND_LOGO_SRC = '/assets/aistudio/file_00000000cf10921187db54a495e526d6_c96cf669.png';

interface BrandMarkProps {
  className?: string;
  inverted?: boolean;
  alt?: string;
}

/**
 * Official emblem for United Youth For Action (UYFA).
 * Subtle brightness/contrast lift pushes the near-white matte (254,254,254) to pure white
 * so multiply blending disappears cleanly on light surfaces and inside the dark-footer medallion.
 */
export function BrandMark({ className = 'w-9 h-9', inverted = false, alt = '' }: BrandMarkProps) {
  if (inverted) {
    return (
      <span
        className={`${className} shrink-0 inline-flex items-center justify-center rounded-full overflow-hidden bg-white p-1.5 ring-1 ring-white/20`}
      >
        <img
          src={BRAND_LOGO_SRC}
          alt={alt}
          aria-hidden={alt === '' ? true : undefined}
          className="w-full h-full object-contain mix-blend-multiply brightness-[1.04] contrast-[1.04]"
        />
      </span>
    );
  }

  return (
    <img
      src={BRAND_LOGO_SRC}
      alt={alt}
      aria-hidden={alt === '' ? true : undefined}
      className={`${className} shrink-0 object-contain mix-blend-multiply brightness-[1.04] contrast-[1.04]`}
    />
  );
}
