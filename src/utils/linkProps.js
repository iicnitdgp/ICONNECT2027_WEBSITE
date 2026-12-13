export const linkProps = (url, fallbackPath) => {
  if (url) return { href: url };
  if (fallbackPath) return { to: fallbackPath };
  return {};
};
