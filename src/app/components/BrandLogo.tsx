import rudrantsLogo from '../../assets/rudrants-logo.png';

interface BrandLogoProps {
  className?: string;
  compact?: boolean;
}

export function BrandLogo({ className = '', compact = false }: BrandLogoProps) {
  return (
    <img
      src={rudrantsLogo}
      alt="Rudrants - Software Tech Solutions"
      className={`${compact ? 'h-12' : 'h-16'} w-auto object-contain ${className}`}
    />
  );
}
