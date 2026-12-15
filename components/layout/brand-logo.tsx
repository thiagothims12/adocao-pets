import { useId } from 'react';
import { cn } from '@/lib/utils';

interface BrandLogoMarkProps {
  className?: string;
}

/** Emblema vetorial oficial do Adoção Pets: casinha de abrigo + patinha-coração. */
export function BrandLogoMark({ className }: BrandLogoMarkProps) {
  const gradientId = useId();

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={cn('h-9 w-9 shrink-0 drop-shadow-xs', className)}
    >
      <defs>
        <linearGradient
          id={gradientId}
          x1="6"
          y1="6"
          x2="58"
          y2="58"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#FF7F5C" />
          <stop offset="55%" stopColor="#FF6B4A" />
          <stop offset="100%" stopColor="#E64B2B" />
        </linearGradient>
      </defs>

      <rect x="2" y="2" width="60" height="60" rx="16" fill={`url(#${gradientId})`} />

      <path
        d="M50 11 L51.4 14.1 L54.5 15.5 L51.4 16.9 L50 20 L48.6 16.9 L45.5 15.5 L48.6 14.1 Z"
        fill="#FFD23F"
      />

      <path
        d="M12.5 29.5 L30.2 14.2 C31.2 13.3 32.8 13.3 33.8 14.2 L51.5 29.5 C52.7 30.5 52 32.5 50.4 32.5 L46 32.5 L46 47.5 C46 50.3 43.8 52.5 41 52.5 L23 52.5 C20.2 52.5 18 50.3 18 47.5 L18 32.5 L13.6 32.5 C12 32.5 11.3 30.5 12.5 29.5 Z"
        fill="#FFFDF7"
      />

      <circle cx="25.2" cy="30.6" r="2.4" fill="#15B8A6" />
      <circle cx="32" cy="27.8" r="2.7" fill="#15B8A6" />
      <circle cx="38.8" cy="30.6" r="2.4" fill="#15B8A6" />

      <path
        d="M32 47.8 C26.4 44.1 23.6 40.8 23.6 37.6 C23.6 35.3 25.4 33.6 27.7 33.6 C29.5 33.6 31 34.6 32 36.2 C33 34.6 34.5 33.6 36.3 33.6 C38.6 33.6 40.4 35.3 40.4 37.6 C40.4 40.8 37.6 44.1 32 47.8 Z"
        fill="#FF6B4A"
      />
    </svg>
  );
}

interface BrandLogoProps {
  tone?: 'light' | 'dark';
  markClassName?: string;
  textClassName?: string;
}

/** Marca completa (emblema + nome) para cabeçalho e rodapé. */
export function BrandLogo({
  tone = 'light',
  markClassName,
  textClassName,
}: BrandLogoProps) {
  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap">
      <BrandLogoMark className={markClassName} />
      <span
        className={cn(
          'font-display text-xl font-bold tracking-tight',
          tone === 'dark' ? 'text-white' : 'text-[#1F1A38]',
          textClassName
        )}
      >
        Adoção{' '}
        <span className={tone === 'dark' ? 'text-[#FF8A65]' : 'text-[#FF6B4A]'}>Pets</span>
      </span>
    </span>
  );
}
