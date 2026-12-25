import rudrantsLogo from '../../assets/rudrants-logo.png';

interface BrandLogoProps {
  className?: string;
  compact?: boolean;
  showName?: boolean;
}

export function BrandLogo({ className = '', compact = false, showName = false }: BrandLogoProps) {
  const logo = (
    <img
      src={rudrantsLogo}
      alt="Rudrants - Software Tech Solutions"
      className={`${compact ? 'h-12' : 'h-16'} w-auto object-contain ${className}`}
    />
  );

  if (!showName) {
    return logo;
  }

  return (
    <span className="inline-flex items-center gap-2">
      {logo}
      <span className="text-xl font-semibold tracking-wide">Rudrants</span>
    </span>
  );
}
