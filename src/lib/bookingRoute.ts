/**
 * Contextual booking target per route, shared by the nav "Boka Nu"
 * button and the mobile sticky bar.
 */
export interface BookingTarget {
  /** Where "Boka Nu" goes. */
  href: string;
  /** Label for the nav CTA. */
  label: string;
  /** Where the sticky bar's "Få pris" goes. */
  priceHref: string;
}

export function getBookingTarget(pathname: string | null): BookingTarget {
  const path = pathname ?? "/";

  if (
    path.startsWith("/flyttstadning") ||
    path.startsWith("/boka-flyttstadning") ||
    path === "/flyttstad" ||
    path === "/flyttstadinfo" ||
    path === "/uppsalastad"
  ) {
    return {
      href: "/boka-flyttstadning",
      label: "Boka Nu",
      priceHref: path.startsWith("/flyttstadning")
        ? "#pris"
        : "/flyttstadning-uppsala#pris",
    };
  }

  if (
    path.startsWith("/flytthjalp") ||
    path.startsWith("/boka-flytthjalp") ||
    path === "/uppsalaflytt"
  ) {
    return { href: "/boka-flytthjalp", label: "Boka Nu", priceHref: "/boka-flytthjalp" };
  }

  if (path.startsWith("/byggstad") || path.startsWith("/boka-byggstad")) {
    return { href: "/boka-byggstad", label: "Boka Nu", priceHref: "/boka-byggstad" };
  }

  if (path.startsWith("/foretagstad") || path.startsWith("/fonsterputs")) {
    return { href: "/kontakt", label: "Få gratis offert", priceHref: "/kontakt" };
  }

  // Home (and every other page): jump to the services section.
  return { href: "/#tjanster", label: "Boka Nu", priceHref: "/flyttstadning-uppsala#pris" };
}

/** Routes where the mobile sticky bar would obstruct a form/flow. */
export function hideStickyBar(pathname: string | null): boolean {
  const path = pathname ?? "/";
  return (
    path.startsWith("/boka-") ||
    path.startsWith("/bokning-tack") ||
    path.startsWith("/kontakt")
  );
}
