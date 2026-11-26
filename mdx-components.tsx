import fs from "node:fs";
import path from "node:path";
import type { ComponentProps } from "react";
import type { MDXComponents } from "mdx/types";

// Internal link guard. A link in MDX copy to a route that does not exist yet
// (a planned post) renders as plain text. Once the route lands, the next build
// turns it into a link without touching the copy.

let routes: Set<string> | null = null;

/** Static app routes plus the slug of every content/pages/*.mdx file, read from disk at build time. */
function knownRoutes(): Set<string> {
  if (routes) return routes;
  const found = new Set<string>(["/"]);
  const appDir = path.join(process.cwd(), "app");
  const walk = (dir: string, prefix: string) => {
    for (const entry of fs.readdirSync(/*turbopackIgnore: true*/ dir, { withFileTypes: true })) {
      if (!entry.isDirectory() || /^[_[(.]/.test(entry.name)) continue;
      const route = `${prefix}/${entry.name}`;
      const full = path.join(/*turbopackIgnore: true*/ dir, entry.name);
      if (fs.readdirSync(/*turbopackIgnore: true*/ full).some((f) => /^page\.(tsx|ts|jsx|js|mdx)$/.test(f))) found.add(route);
      walk(full, route);
    }
  };
  walk(appDir, "");
  const pagesDir = path.join(process.cwd(), "content", "pages");
  for (const file of fs.readdirSync(pagesDir).filter((f) => f.endsWith(".mdx"))) {
    const slug = /slug:\s*["']([^"']+)["']/.exec(fs.readFileSync(path.join(pagesDir, file), "utf8"))?.[1];
    if (slug) found.add(`/${slug}`);
  }
  routes = found;
  return found;
}

function A({ href = "", children, ...rest }: ComponentProps<"a">) {
  if (/^https?:\/\//.test(href)) {
    return (
      <a href={href} target="_blank" rel="noopener" {...rest}>
        {children}
      </a>
    );
  }
  if (href.startsWith("/")) {
    const route = href.replace(/[?#].*$/, "").replace(/(.)\/$/, "$1");
    if (!knownRoutes().has(route)) return <span>{children}</span>;
  }
  return (
    <a href={href} {...rest}>
      {children}
    </a>
  );
}

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return { a: A, ...components };
}
