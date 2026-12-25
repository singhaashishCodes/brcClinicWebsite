import type { HTMLAttributes } from "react";

declare module "react" {
  namespace JSX {
    interface IntrinsicElements {
      marquee: HTMLAttributes<HTMLElement> & {
        behavior?: "scroll" | "slide" | "alternate";
        direction?: "left" | "right" | "up" | "down";
        scrollAmount?: number;
      };
    }
  }
}
