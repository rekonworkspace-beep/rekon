// External links (anything that leaves the site) open in a new tab.
export const extProps = (href: string) =>
  /^https?:\/\//i.test(href) ? ({ target: "_blank", rel: "noopener noreferrer" } as const) : {};
