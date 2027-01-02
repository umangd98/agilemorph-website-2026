import { CASE_STUDIES } from "@/content/case-studies";
import { clientLabel } from "@/content/clients";
import { COMPANY, FAQ, FDE_EXPLAINER, ONE_LINER } from "@/content/site";
import { SITE_URL } from "@/lib/structured-data";
import { sanityFetch } from "@/sanity/fetch";
import { allBlogPostsForLlmsQuery } from "@/sanity/queries";

export const revalidate = 86400;

/**
 * llms.txt (llmstxt.org): a plain-markdown map of the site for AI assistants,
 * built from the same copy the pages render.
 */
export async function GET() {
  let posts: Array<{ slug: string; title: string; excerpt?: string }> = [];
  try {
    posts = (await sanityFetch({ query: allBlogPostsForLlmsQuery, tags: ["blogPost"] })) ?? [];
  } catch {
    posts = [];
  }

  const lines = [
    `# ${COMPANY.name}`,
    "",
    `> ${ONE_LINER}`,
    "",
    FDE_EXPLAINER,
    "",
    `Also known as: AgileMorph, AgileMorph Solutions. Registered name: ${COMPANY.legalName}. Based in ${COMPANY.location}. Contact: ${COMPANY.email}.`,
    "",
    "## Pages",
    `- [How we work](${SITE_URL}/how-we-work): forward deployed engineering explained: the five stages, the free AI audit, what we build and how it differs from an IT vendor.`,
    `- [Case studies](${SITE_URL}/case-studies): client projects, and the founders' own earlier work.`,
    `- [About](${SITE_URL}/about): the founders and the firm.`,
    `- [Contact](${SITE_URL}/contact): book a discovery call.`,
    "",
    "## Case studies",
    ...CASE_STUDIES.map((study) => `- [${study.title}](${SITE_URL}/case-studies/${study.slug}): ${study.tier === "founders" ? "Founders' earlier work, not an Agilemorph client project. " : ""}${clientLabel(study.client)}. ${study.built ?? study.results[0]!.line}.`),
    "",
    "## Questions buyers ask",
    ...FAQ.flatMap(([question, answer]) => [`### ${question}`, answer, ""]),
    "## Blog",
    ...posts.map((post) => `- [${post.title}](${SITE_URL}/blog/${post.slug})${post.excerpt ? `: ${post.excerpt}` : ""}`),
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
