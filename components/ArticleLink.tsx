import Link from "next/link";
import { getContent } from "@/content";
import Icon from "./Icon";

/**
 * A descriptive link to one article (`articleLinks` in content/site.ts), e.g. the cost guide
 * from the home page, /services, /faq and /landlord-safe. Renders nothing while the article
 * is a draft or missing, so no page links to an unpublished article.
 */
export default async function ArticleLink({
  id,
  className = "more-link",
}: {
  id: "costGuide";
  className?: string;
}) {
  const { articleLinks, articles, link } = await getContent();
  const { slug, text } = articleLinks[id];
  if (!text || !articles.some((a) => a.slug === slug)) return null;
  return (
    <p className={className}>
      <Link href={link(`/articles/${slug}`)}>
        {text} <Icon name="arrow" size={16} />
      </Link>
    </p>
  );
}
