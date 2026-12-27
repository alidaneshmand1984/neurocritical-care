export function BrandLogo({ size = 38 }) {
  return (
    <img
      src="./logo-192.png?v=2"
      alt="Neurocritical Care emblem"
      width={size}
      height={size}
      className="brand-logo-img"
      decoding="async"
    />
  );
}
