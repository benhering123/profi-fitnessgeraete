import type { ComponentProps } from "react";
import { isPublished } from "@/lib/posts";

// One link component for copy and navigation blocks.
// - External http(s) links open in a new tab with rel="noopener". Callers that
//   cite a competitor page pass rel="nofollow noopener" themselves.
// - Internal links render as <a> only when the target is a published route in
//   this build. A planned or draft post renders as plain text, so the copy can
//   name it now and the next build turns it into a link once it is live.

export function SmartLink({ href = "", children, rel, ...rest }: ComponentProps<"a">) {
  if (/^https?:\/\//.test(href)) {
    return (
      <a href={href} target="_blank" rel={rel ?? "noopener"} {...rest}>
        {children}
      </a>
    );
  }
  if (href.startsWith("/") && !isPublished(href)) {
    return (
      <span className="unpub" data-href={href}>
        {children}
      </span>
    );
  }
  return (
    <a href={href} rel={rel} {...rest}>
      {children}
    </a>
  );
}
