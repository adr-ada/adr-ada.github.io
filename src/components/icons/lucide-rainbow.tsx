import type { SVGProps } from "react";

export function RainbowIcon({ size = 24, strokeWidth = 2, ...props }: SVGProps<SVGSVGElement> & { size?: number | string; strokeWidth?: number | string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      {...props}
    >
      <g fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round"><path d="M22 17a10 10 0 0-20"/><path d="M6 17a6 6 0 1 12"/><path d="M10 17a2 2 0 1 4"/></g>
    </svg>
  );
}
