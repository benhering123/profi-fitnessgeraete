import { isPublished, showDrafts, type RelatedRef } from "@/lib/posts";
import { SmartLink } from "./SmartLink";

// "Weiterlesen" block under a post. Entries come from the post's `related`
// export (copied from the link map). In a normal build only published posts
// appear; drafts and planned posts are left out, and the block disappears when
// nothing is left. In a SHOW_DRAFTS=1 preview every entry is listed so the
// editor sees the full block; unpublished ones render as plain text.

export function RelatedPosts({ items }: { items: RelatedRef[] }) {
  const preview = showDrafts();
  const shown = preview ? items : items.filter((r) => isPublished(`/${r.slug}`));
  if (shown.length === 0) return null;
  return (
    <aside className="rel" aria-labelledby="rel-h">
      <h2 id="rel-h" className="rel__h">
        Weiterlesen
      </h2>
      <ol className="rel__list">
        {shown.map((r) => {
          const live = isPublished(`/${r.slug}`);
          return (
            <li key={r.slug} className={live ? undefined : "rel__off"}>
              <SmartLink href={`/${r.slug}`}>{r.title}</SmartLink>
              {!live && <span className="rel__state">noch nicht veröffentlicht</span>}
            </li>
          );
        })}
      </ol>
    </aside>
  );
}
