import type { MDXComponents } from "mdx/types";
import { SmartLink } from "@/components/SmartLink";

// Every Markdown link in MDX copy goes through SmartLink: external links open in
// a new tab, and internal links to a route that is not published in this build
// (a planned post, or a draft outside SHOW_DRAFTS=1) render as plain text.

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return { a: SmartLink, ...components };
}
