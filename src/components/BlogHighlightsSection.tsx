import { ArrowUpRight } from 'lucide-react';
import { BLOG_ARTICLES, type BlogArticle } from '../data/communityData';

interface BlogHighlightsSectionProps {
  onOpenArticle: (articleId: string) => void;
  onOpenAllBlogs: () => void;
}

export function BlogHighlightsSection({
  onOpenArticle,
  onOpenAllBlogs,
}: BlogHighlightsSectionProps) {
  const highlights: BlogArticle[] = BLOG_ARTICLES.slice(0, 3);

  return (
    <section
      id="blogs"
      className="bg-white text-[#141414] py-20 sm:py-24 px-5 sm:px-8 border-t border-black/[0.06]"
    >
      <div className="max-w-6xl mx-auto">
        {/* Editorial Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <div className="text-[13px] font-medium text-[#737373]">From the journal</div>
            <h2 className="mt-1.5 text-[clamp(1.85rem,3.6vw,2.75rem)] font-medium leading-[1.12] tracking-[-0.025em] text-[#141414]">
              Blog highlights
            </h2>
          </div>

          <button
            type="button"
            onClick={onOpenAllBlogs}
            className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#141414] hover:underline underline-offset-4 cursor-pointer whitespace-nowrap self-start sm:self-auto"
          >
            <span>Explore all articles</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>

        {/* 3 Clean Editorial Highlight Cards with Cover Imagery */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          {highlights.map((post) => (
            <article
              key={post.id}
              className="group rounded-2xl border border-black/[0.08] bg-[#fafafa] hover:bg-white hover:border-black/[0.18] hover:shadow-[0_18px_40px_rgba(15,23,42,0.06)] transition-all duration-200 flex flex-col justify-between overflow-hidden"
            >
              <div>
                <button
                  type="button"
                  onClick={() => onOpenArticle(post.id)}
                  className="block w-full aspect-[16/9] overflow-hidden bg-gradient-to-br from-neutral-200 to-neutral-300 cursor-pointer focus-visible:outline-none"
                  aria-label={`Read ${post.title}`}
                >
                  <img
                    src={post.coverImage}
                    alt={post.coverAlt}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </button>

                <div className="p-6 pb-0">
                  {/* Unboxed metadata with subtle dot separators */}
                  <div className="flex items-center gap-2 text-[12px] text-[#737373]">
                    <span className="font-medium text-[#404040]">{post.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{post.publishedAt}</span>
                    <span aria-hidden="true">·</span>
                    <span>{post.readTime}</span>
                  </div>

                  <h3 className="mt-3.5 text-[19px] font-semibold leading-[1.3] tracking-[-0.015em] text-[#141414] group-hover:text-black">
                    <button
                      type="button"
                      onClick={() => onOpenArticle(post.id)}
                      className="text-left cursor-pointer focus-visible:outline-none"
                    >
                      {post.title}
                    </button>
                  </h3>

                  <p className="mt-2.5 text-[14px] leading-[1.6] text-[#525252]">
                    {post.excerpt}
                  </p>
                </div>
              </div>

              <div className="m-6 mt-6 pt-4 border-t border-black/[0.06] flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <div className="text-[13px] font-medium text-[#141414] truncate">
                    {post.authorName}
                  </div>
                  <div className="text-[11.5px] text-[#737373] truncate">{post.authorRole}</div>
                </div>

                <button
                  type="button"
                  onClick={() => onOpenArticle(post.id)}
                  className="inline-flex items-center gap-1 text-[13px] font-medium text-[#141414] group-hover:translate-x-0.5 transition-transform cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>Read</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
