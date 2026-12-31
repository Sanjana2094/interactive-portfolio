import { BRAND_ICONS, type BrandIconKey } from '@/data/brandIcons';

export default function BrandLogo({
  name,
  className = 'h-5 w-5',
}: {
  name: BrandIconKey;
  className?: string;
}) {
  const icon = BRAND_ICONS[name];
  const fill = icon.hex === '000000' ? 'currentColor' : `#${icon.hex}`;
  return (
    <svg viewBox="0 0 24 24" role="img" aria-label={name} className={className} fill={fill}>
      <path d={icon.path} />
    </svg>
  );
}
