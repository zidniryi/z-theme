import { useId } from "react";

export function LogoMark({ className }: { className?: string }) {
  const id = useId();
  const maskId = `ztheme-logo-mask-${id}`;

  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <mask id={maskId} maskUnits="userSpaceOnUse">
        <rect width="24" height="24" fill="black" />
        <g fill="white">
          <path d="M12 12C9.4 9.4 9.4 5.6 12 2C14.6 5.6 14.6 9.4 12 12Z" />
          <path
            d="M12 12C9.4 9.4 9.4 5.6 12 2C14.6 5.6 14.6 9.4 12 12Z"
            transform="rotate(60 12 12)"
          />
          <path
            d="M12 12C9.4 9.4 9.4 5.6 12 2C14.6 5.6 14.6 9.4 12 12Z"
            transform="rotate(120 12 12)"
          />
          <path
            d="M12 12C9.4 9.4 9.4 5.6 12 2C14.6 5.6 14.6 9.4 12 12Z"
            transform="rotate(180 12 12)"
          />
          <path
            d="M12 12C9.4 9.4 9.4 5.6 12 2C14.6 5.6 14.6 9.4 12 12Z"
            transform="rotate(240 12 12)"
          />
          <path
            d="M12 12C9.4 9.4 9.4 5.6 12 2C14.6 5.6 14.6 9.4 12 12Z"
            transform="rotate(300 12 12)"
          />
        </g>
        <path
          d="M8.75 8H15.25L8.75 16H15.25"
          stroke="black"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      </mask>
      <rect width="24" height="24" fill="currentColor" mask={`url(#${maskId})`} />
    </svg>
  );
}
