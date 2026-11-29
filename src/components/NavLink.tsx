"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { forwardRef, type ComponentPropsWithoutRef } from "react";
import { useSmoothScroll } from "./SmoothScroll";

type Props = ComponentPropsWithoutRef<typeof Link> & { href: string };

/**
 * Link to "/#section". On the home page it smooth-scrolls in place;
 * from other pages it navigates home and lands on the section.
 */
export const NavLink = forwardRef<HTMLAnchorElement, Props>(function NavLink({ href, onClick, ...rest }, ref) {
  const pathname = usePathname();
  const { scrollTo } = useSmoothScroll();

  return (
    <Link
      ref={ref}
      href={href}
      scroll={!href.includes("#")}
      onClick={(e) => {
        onClick?.(e);
        const hash = href.split("#")[1];
        if (pathname === "/" && hash !== undefined) {
          e.preventDefault();
          scrollTo(hash && hash !== "top" ? `#${hash}` : 0);
          history.replaceState(null, "", hash && hash !== "top" ? `#${hash}` : "/");
        }
      }}
      {...rest}
    />
  );
});
