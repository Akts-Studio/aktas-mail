import { useId } from "react";

/**
 * Aktaş Mail markası. Yollar akts-landing/logolar/uret.py
 * (KENDI_MARKA "aktas-mail") çıktısının birebir aynısı; elle çizilmedi.
 * Değişecekse önce uret.py değişir, sonra buraya kopyalanır.
 * Gradyan kimliği useId ile tekil: sayfada birden çok logo olabiliyor.
 */
export function Logo({
  size = 44,
  muted = false,
  className,
}: {
  size?: number;
  muted?: boolean;
  className?: string;
}) {
  const id = `g-am-${useId().replace(/:/g, "")}`;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      className={className}
      role="img"
      aria-label="Aktaş Mail"
      style={muted ? { opacity: 0.28 } : undefined}
    >
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#5b9bff" />
          <stop offset="1" stopColor="#1558d6" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="60" height="60" rx="15" fill={`url(#${id})`} />
      <g strokeWidth="5.9" strokeLinecap="round" fill="none">
        <path d="M32 17 L45.3 45" stroke="#fff" />
        <path d="M32 17 L18.7 45" stroke="#fff" />
        <path d="M24.5 36.3 H39.5" stroke="#c2e7ff" />
      </g>
    </svg>
  );
}
