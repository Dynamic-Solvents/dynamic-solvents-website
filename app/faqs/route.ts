// The FAQs now live on the homepage. Keep old links and bookmarks working with a permanent redirect.
const target = "/#faqs";

function moved() {
  return new Response(null, { status: 308, headers: { location: target, "cache-control": "public, max-age=3600" } });
}

export const GET = moved;
export const HEAD = moved;
