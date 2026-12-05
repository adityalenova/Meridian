import { useEffect, useState, type FormEvent } from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  HelpCircle,
  MessageSquare,
  Plus,
  Search,
  ThumbsUp,
} from 'lucide-react';
import {
  BLOG_ARTICLES,
  INITIAL_FORUM_THREADS,
  INITIAL_QUERIES,
  type BlogArticle,
  type CommunityQuery,
  type ForumThread,
} from '../data/communityData';

export type CommunitySubPage = 'blog' | 'forum' | 'queries';

interface CommunityPageProps {
  activeSubPage: CommunitySubPage;
  selectedArticleId: string | null;
  onSelectSubPage: (sub: CommunitySubPage) => void;
  onSelectArticle: (articleId: string | null) => void;
  onNavigateHome: () => void;
}

const FORUM_CATEGORIES: Array<'All' | ForumThread['category']> = [
  'All',
  'MCP Connectors',
  'Workflows',
  'Governance',
  'Venture Ops',
];

export function CommunityPage({
  activeSubPage,
  selectedArticleId,
  onSelectSubPage,
  onSelectArticle,
  onNavigateHome,
}: CommunityPageProps) {
  const [searchTerm, setSearchTerm] = useState('');

  // Forum state
  const [forumThreads, setForumThreads] = useState<ForumThread[]>(INITIAL_FORUM_THREADS);
  const [forumCategory, setForumCategory] =
    useState<(typeof FORUM_CATEGORIES)[number]>('All');
  const [upvotedIds, setUpvotedIds] = useState<Record<string, boolean>>({});
  const [expandedThreadId, setExpandedThreadId] = useState<string | null>('ft-1');
  const [replyDrafts, setReplyDrafts] = useState<Record<string, string>>({});
  const [showNewThreadForm, setShowNewThreadForm] = useState(false);
  const [newThreadTitle, setNewThreadTitle] = useState('');
  const [newThreadCategory, setNewThreadCategory] =
    useState<ForumThread['category']>('MCP Connectors');
  const [newThreadBody, setNewThreadBody] = useState('');

  // Queries state
  const [queries, setQueries] = useState<CommunityQuery[]>(INITIAL_QUERIES);
  const [queryStatusFilter, setQueryStatusFilter] = useState<'All' | 'Answered' | 'Open'>('All');
  const [expandedQueryId, setExpandedQueryId] = useState<string | null>('q-1');
  const [showNewQueryForm, setShowNewQueryForm] = useState(false);
  const [newQueryTitle, setNewQueryTitle] = useState('');
  const [newQueryTopic, setNewQueryTopic] = useState('MCP Connectors');
  const [newQueryBody, setNewQueryBody] = useState('');

  useEffect(() => {
    setSearchTerm('');
  }, [activeSubPage]);

  const activeArticle: BlogArticle | undefined = selectedArticleId
    ? BLOG_ARTICLES.find((a) => a.id === selectedArticleId)
    : undefined;

  const filteredBlogs = BLOG_ARTICLES.filter((post) => {
    const q = searchTerm.trim().toLowerCase();
    if (!q) return true;
    return (
      post.title.toLowerCase().includes(q) ||
      post.excerpt.toLowerCase().includes(q) ||
      post.category.toLowerCase().includes(q)
    );
  });

  const filteredThreads = forumThreads.filter((thread) => {
    if (forumCategory !== 'All' && thread.category !== forumCategory) return false;
    const q = searchTerm.trim().toLowerCase();
    if (!q) return true;
    return (
      thread.title.toLowerCase().includes(q) ||
      thread.body.toLowerCase().includes(q) ||
      thread.author.toLowerCase().includes(q)
    );
  });

  const filteredQueries = queries.filter((item) => {
    if (queryStatusFilter !== 'All' && item.status !== queryStatusFilter) return false;
    const q = searchTerm.trim().toLowerCase();
    if (!q) return true;
    return (
      item.title.toLowerCase().includes(q) ||
      item.question.toLowerCase().includes(q) ||
      item.topic.toLowerCase().includes(q)
    );
  });

  const toggleUpvote = (threadId: string) => {
    const wasUpvoted = Boolean(upvotedIds[threadId]);
    setUpvotedIds((prev) => ({ ...prev, [threadId]: !wasUpvoted }));
    setForumThreads((prev) =>
      prev.map((t) =>
        t.id === threadId ? { ...t, upvotes: t.upvotes + (wasUpvoted ? -1 : 1) } : t,
      ),
    );
  };

  const handleReplySubmit = (e: FormEvent, threadId: string) => {
    e.preventDefault();
    const draft = (replyDrafts[threadId] || '').trim();
    if (!draft) return;

    setForumThreads((prev) =>
      prev.map((t) =>
        t.id === threadId
          ? {
              ...t,
              replies: [
                ...t.replies,
                {
                  id: `rep-${Date.now()}`,
                  author: 'You',
                  role: 'Community Member',
                  createdAt: 'Just now',
                  body: draft,
                },
              ],
            }
          : t,
      ),
    );
    setReplyDrafts((prev) => ({ ...prev, [threadId]: '' }));
  };

  const handleCreateThread = (e: FormEvent) => {
    e.preventDefault();
    if (!newThreadTitle.trim() || !newThreadBody.trim()) return;

    const created: ForumThread = {
      id: `ft-${Date.now()}`,
      category: newThreadCategory,
      title: newThreadTitle.trim(),
      author: 'You',
      role: 'Workspace Builder',
      createdAt: 'Just now',
      upvotes: 1,
      body: newThreadBody.trim(),
      replies: [],
    };
    setForumThreads((prev) => [created, ...prev]);
    setNewThreadTitle('');
    setNewThreadBody('');
    setShowNewThreadForm(false);
    setExpandedThreadId(created.id);
  };

  const handleCreateQuery = (e: FormEvent) => {
    e.preventDefault();
    if (!newQueryTitle.trim() || !newQueryBody.trim()) return;

    const created: CommunityQuery = {
      id: `q-${Date.now()}`,
      title: newQueryTitle.trim(),
      askedBy: 'You',
      topic: newQueryTopic.trim() || 'General',
      createdAt: 'Just now',
      status: 'Open',
      question: newQueryBody.trim(),
    };
    setQueries((prev) => [created, ...prev]);
    setNewQueryTitle('');
    setNewQueryBody('');
    setShowNewQueryForm(false);
    setExpandedQueryId(created.id);
  };

  return (
    <main className="min-h-[calc(100vh-4rem)] bg-[#fafafa] text-[#141414] pb-20">
      {/* Community Header & Sub-page Navigation */}
      <section className="bg-white border-b border-black/[0.08]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 pt-10 pb-8">
          <button
            type="button"
            onClick={onNavigateHome}
            className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[#666666] hover:text-[#141414] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Meridian</span>
          </button>

          <div className="mt-5 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <h1 className="text-[clamp(2rem,4vw,3rem)] font-medium leading-[1.08] tracking-[-0.03em] text-[#141414]">
                Meridian Community
              </h1>
              <p className="mt-2.5 max-w-2xl text-[15.5px] leading-[1.6] text-[#525252]">
                Engineering dispatches, operator workflows, and technical Q&A from teams running Meridian across their ventures.
              </p>
            </div>

            {/* Search bar */}
            {!activeArticle && (
              <div className="relative w-full md:w-72 shrink-0">
                <Search className="w-4 h-4 text-[#737373] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="search"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder={`Search ${activeSubPage}...`}
                  aria-label={`Search ${activeSubPage}`}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-black/[0.12] bg-[#fafafa] focus:bg-white text-[14px] text-[#141414] placeholder:text-[#8c8c8c] focus:outline-none focus:ring-2 focus:ring-[#141414]"
                />
              </div>
            )}
          </div>

          {/* Sub-pages Tab Bar: Blog / Forum / Queries */}
          <div className="mt-8 flex items-center gap-2 border-t border-black/[0.06] pt-5 overflow-x-auto">
            <button
              type="button"
              onClick={() => {
                onSelectArticle(null);
                onSelectSubPage('blog');
              }}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-[14px] font-medium transition-colors whitespace-nowrap cursor-pointer ${
                activeSubPage === 'blog'
                  ? 'bg-[#141414] text-white'
                  : 'text-[#525252] hover:bg-black/[0.04] hover:text-[#141414]'
              }`}
            >
              <BookOpen className="w-4 h-4" />
              <span>Blog</span>
            </button>

            <button
              type="button"
              onClick={() => {
                onSelectArticle(null);
                onSelectSubPage('forum');
              }}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-[14px] font-medium transition-colors whitespace-nowrap cursor-pointer ${
                activeSubPage === 'forum'
                  ? 'bg-[#141414] text-white'
                  : 'text-[#525252] hover:bg-black/[0.04] hover:text-[#141414]'
              }`}
            >
              <MessageSquare className="w-4 h-4" />
              <span>Forum</span>
            </button>

            <button
              type="button"
              onClick={() => {
                onSelectArticle(null);
                onSelectSubPage('queries');
              }}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-[14px] font-medium transition-colors whitespace-nowrap cursor-pointer ${
                activeSubPage === 'queries'
                  ? 'bg-[#141414] text-white'
                  : 'text-[#525252] hover:bg-black/[0.04] hover:text-[#141414]'
              }`}
            >
              <HelpCircle className="w-4 h-4" />
              <span>Queries</span>
            </button>
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <div className="max-w-6xl mx-auto px-5 sm:px-8 pt-10">
        {/* SUB-PAGE 1: BLOG */}
        {activeSubPage === 'blog' && !activeArticle && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredBlogs.map((post) => (
              <article
                key={post.id}
                className="group rounded-2xl bg-white border border-black/[0.08] overflow-hidden flex flex-col justify-between hover:border-black/[0.2] hover:shadow-[0_18px_40px_rgba(15,23,42,0.06)] transition-all"
              >
                <div>
                  <button
                    type="button"
                    onClick={() => onSelectArticle(post.id)}
                    className="block w-full aspect-[16/9] overflow-hidden bg-gradient-to-br from-neutral-200 to-neutral-300 cursor-pointer"
                    aria-label={`Read ${post.title}`}
                  >
                    <img
                      src={post.coverImage}
                      alt={post.coverAlt}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </button>

                  <div className="p-7 pb-0">
                    <div className="flex items-center gap-2 text-[12.5px] text-[#737373]">
                      <span className="font-medium text-[#141414]">{post.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{post.publishedAt}</span>
                      <span aria-hidden="true">·</span>
                      <span>{post.readTime}</span>
                    </div>

                    <h2 className="mt-3.5 text-[22px] font-semibold leading-[1.28] tracking-[-0.02em] text-[#141414]">
                      <button
                        type="button"
                        onClick={() => onSelectArticle(post.id)}
                        className="text-left hover:underline underline-offset-4 cursor-pointer"
                      >
                        {post.title}
                      </button>
                    </h2>

                    <p className="mt-3 text-[14.5px] leading-[1.65] text-[#525252]">
                      {post.excerpt}
                    </p>
                  </div>
                </div>

                <div className="m-7 mt-7 pt-4 border-t border-black/[0.06] flex items-center justify-between gap-4">
                  <div>
                    <div className="text-[13.5px] font-medium text-[#141414]">
                      {post.authorName}
                    </div>
                    <div className="text-[12px] text-[#737373]">{post.authorRole}</div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onSelectArticle(post.id)}
                    className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[#141414] hover:translate-x-0.5 transition-transform cursor-pointer"
                  >
                    <span>Read article</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </article>
            ))}

            {filteredBlogs.length === 0 && (
              <div className="md:col-span-2 rounded-2xl bg-white border border-black/[0.08] p-12 text-center text-[#525252]">
                No blog articles match "{searchTerm}".
              </div>
            )}
          </div>
        )}

        {/* BLOG ARTICLE DETAIL READER */}
        {activeSubPage === 'blog' && activeArticle && (
          <article className="max-w-3xl mx-auto rounded-3xl bg-white border border-black/[0.08] p-7 sm:p-11 shadow-[0_18px_45px_rgba(15,23,42,0.05)]">
            <button
              type="button"
              onClick={() => onSelectArticle(null)}
              className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[#525252] hover:text-[#141414] cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>All blog articles</span>
            </button>

            <div className="mt-6 flex items-center gap-2 text-[13px] text-[#737373]">
              <span className="font-medium text-[#141414]">{activeArticle.category}</span>
              <span aria-hidden="true">·</span>
              <span>{activeArticle.publishedAt}</span>
              <span aria-hidden="true">·</span>
              <span>{activeArticle.readTime}</span>
            </div>

            <h2 className="mt-3 text-[clamp(1.75rem,3.4vw,2.5rem)] font-semibold leading-[1.15] tracking-[-0.025em] text-[#141414]">
              {activeArticle.title}
            </h2>

            <div className="mt-5 pb-6 border-b border-black/[0.08] flex items-center justify-between">
              <div>
                <div className="text-[14px] font-medium text-[#141414]">
                  {activeArticle.authorName}
                </div>
                <div className="text-[12.5px] text-[#737373]">{activeArticle.authorRole}</div>
              </div>
            </div>

            <div className="mt-7 rounded-2xl overflow-hidden aspect-[16/9] bg-gradient-to-br from-neutral-200 to-neutral-300">
              <img
                src={activeArticle.coverImage}
                alt={activeArticle.coverAlt}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="mt-7 space-y-5 text-[16px] leading-[1.75] text-[#262626]">
              {activeArticle.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-9 rounded-2xl bg-[#fafafa] border border-black/[0.07] p-6">
              <div className="text-[13.5px] font-semibold text-[#141414]">Key takeaways</div>
              <ul className="mt-3 space-y-2.5">
                {activeArticle.takeaways.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 text-[14.5px] leading-[1.55] text-[#404040]"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#141414] shrink-0 mt-1" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        )}

        {/* SUB-PAGE 2: FORUM */}
        {activeSubPage === 'forum' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-2">
                {FORUM_CATEGORIES.map((category) => (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setForumCategory(category)}
                    className={`px-3.5 py-1.5 rounded-lg text-[13px] font-medium transition-colors cursor-pointer ${
                      forumCategory === category
                        ? 'bg-[#141414] text-white'
                        : 'bg-white border border-black/[0.08] text-[#525252] hover:text-[#141414]'
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => setShowNewThreadForm((v) => !v)}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-[#141414] hover:bg-[#262626] text-white text-[13.5px] font-medium transition-colors whitespace-nowrap cursor-pointer self-start sm:self-auto"
              >
                <Plus className="w-4 h-4" />
                <span>Start discussion</span>
              </button>
            </div>

            {showNewThreadForm && (
              <form
                onSubmit={handleCreateThread}
                className="rounded-2xl bg-white border border-black/[0.12] p-6 space-y-4 shadow-sm"
              >
                <div className="text-[16px] font-semibold text-[#141414]">
                  New forum discussion
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <input
                    type="text"
                    required
                    value={newThreadTitle}
                    onChange={(e) => setNewThreadTitle(e.target.value)}
                    placeholder="Discussion title"
                    className="sm:col-span-2 px-4 py-2.5 rounded-xl border border-black/[0.12] text-[14px] focus:outline-none focus:ring-2 focus:ring-[#141414]"
                  />
                  <select
                    value={newThreadCategory}
                    onChange={(e) =>
                      setNewThreadCategory(e.target.value as ForumThread['category'])
                    }
                    className="px-4 py-2.5 rounded-xl border border-black/[0.12] text-[14px] bg-white focus:outline-none focus:ring-2 focus:ring-[#141414]"
                  >
                    <option value="MCP Connectors">MCP Connectors</option>
                    <option value="Workflows">Workflows</option>
                    <option value="Governance">Governance</option>
                    <option value="Venture Ops">Venture Ops</option>
                  </select>
                </div>
                <textarea
                  rows={3}
                  required
                  value={newThreadBody}
                  onChange={(e) => setNewThreadBody(e.target.value)}
                  placeholder="Share architecture context, connector setup, or questions for the community..."
                  className="w-full px-4 py-3 rounded-xl border border-black/[0.12] text-[14px] focus:outline-none focus:ring-2 focus:ring-[#141414]"
                />
                <div className="flex items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setShowNewThreadForm(false)}
                    className="px-4 py-2 rounded-xl text-[13.5px] font-medium text-[#525252] hover:text-[#141414] cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-xl bg-[#141414] text-white text-[13.5px] font-medium hover:bg-[#262626] cursor-pointer"
                  >
                    Publish thread
                  </button>
                </div>
              </form>
            )}

            <div className="space-y-4">
              {filteredThreads.map((thread) => {
                const isExpanded = expandedThreadId === thread.id;
                const isUpvoted = Boolean(upvotedIds[thread.id]);
                return (
                  <div
                    key={thread.id}
                    className="rounded-2xl bg-white border border-black/[0.08] p-6 transition-all"
                  >
                    <div className="flex items-start gap-4">
                      <button
                        type="button"
                        onClick={() => toggleUpvote(thread.id)}
                        aria-label={`Upvote ${thread.title}`}
                        className={`shrink-0 flex flex-col items-center justify-center w-12 py-2 rounded-xl border text-[13px] font-semibold transition-colors cursor-pointer ${
                          isUpvoted
                            ? 'bg-[#141414] border-[#141414] text-white'
                            : 'bg-[#fafafa] border-black/[0.08] text-[#404040] hover:border-black/25'
                        }`}
                      >
                        <ThumbsUp className="w-3.5 h-3.5 mb-0.5" />
                        <span className="tabular-nums">{thread.upvotes}</span>
                      </button>

                      <div className="flex-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-2 text-[12.5px] text-[#737373]">
                          <span className="font-medium text-[#141414]">{thread.category}</span>
                          <span aria-hidden="true">·</span>
                          <span>{thread.author}</span>
                          <span aria-hidden="true">·</span>
                          <span>{thread.role}</span>
                          <span aria-hidden="true">·</span>
                          <span>{thread.createdAt}</span>
                        </div>

                        <button
                          type="button"
                          onClick={() =>
                            setExpandedThreadId(isExpanded ? null : thread.id)
                          }
                          className="mt-2 w-full text-left flex items-start justify-between gap-4 cursor-pointer group"
                        >
                          <h3 className="text-[18px] font-semibold leading-[1.35] text-[#141414] group-hover:underline underline-offset-4">
                            {thread.title}
                          </h3>
                          <span className="text-[#737373] shrink-0 mt-1">
                            {isExpanded ? (
                              <ChevronUp className="w-4 h-4" />
                            ) : (
                              <ChevronDown className="w-4 h-4" />
                            )}
                          </span>
                        </button>

                        <p className="mt-2 text-[14.5px] leading-[1.6] text-[#525252]">
                          {thread.body}
                        </p>

                        <div className="mt-3 text-[12.5px] font-medium text-[#666666]">
                          {thread.replies.length}{' '}
                          {thread.replies.length === 1 ? 'reply' : 'replies'}
                        </div>

                        {isExpanded && (
                          <div className="mt-5 pt-5 border-t border-black/[0.06] space-y-4">
                            {thread.replies.map((reply) => (
                              <div
                                key={reply.id}
                                className="rounded-xl bg-[#fafafa] border border-black/[0.06] p-4"
                              >
                                <div className="flex items-center gap-2 text-[12.5px] text-[#737373]">
                                  <span className="font-semibold text-[#141414]">
                                    {reply.author}
                                  </span>
                                  <span aria-hidden="true">·</span>
                                  <span>{reply.role}</span>
                                  <span aria-hidden="true">·</span>
                                  <span>{reply.createdAt}</span>
                                </div>
                                <p className="mt-1.5 text-[14px] leading-[1.6] text-[#333333]">
                                  {reply.body}
                                </p>
                              </div>
                            ))}

                            <form
                              onSubmit={(e) => handleReplySubmit(e, thread.id)}
                              className="flex flex-col sm:flex-row gap-2.5"
                            >
                              <input
                                type="text"
                                value={replyDrafts[thread.id] || ''}
                                onChange={(e) =>
                                  setReplyDrafts((prev) => ({
                                    ...prev,
                                    [thread.id]: e.target.value,
                                  }))
                                }
                                placeholder="Add a helpful reply..."
                                className="flex-1 px-4 py-2.5 rounded-xl border border-black/[0.12] bg-white text-[13.5px] focus:outline-none focus:ring-2 focus:ring-[#141414]"
                              />
                              <button
                                type="submit"
                                className="px-4 py-2.5 rounded-xl bg-[#141414] hover:bg-[#262626] text-white text-[13.5px] font-medium whitespace-nowrap cursor-pointer"
                              >
                                Post reply
                              </button>
                            </form>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* SUB-PAGE 3: QUERIES */}
        {activeSubPage === 'queries' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                {(['All', 'Answered', 'Open'] as const).map((status) => (
                  <button
                    key={status}
                    type="button"
                    onClick={() => setQueryStatusFilter(status)}
                    className={`px-3.5 py-1.5 rounded-lg text-[13px] font-medium transition-colors cursor-pointer ${
                      queryStatusFilter === status
                        ? 'bg-[#141414] text-white'
                        : 'bg-white border border-black/[0.08] text-[#525252] hover:text-[#141414]'
                    }`}
                  >
                    {status}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => setShowNewQueryForm((v) => !v)}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-[#141414] hover:bg-[#262626] text-white text-[13.5px] font-medium transition-colors whitespace-nowrap cursor-pointer self-start sm:self-auto"
              >
                <Plus className="w-4 h-4" />
                <span>Ask a query</span>
              </button>
            </div>

            {showNewQueryForm && (
              <form
                onSubmit={handleCreateQuery}
                className="rounded-2xl bg-white border border-black/[0.12] p-6 space-y-4 shadow-sm"
              >
                <div className="text-[16px] font-semibold text-[#141414]">
                  Submit a technical query
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <input
                    type="text"
                    required
                    value={newQueryTitle}
                    onChange={(e) => setNewQueryTitle(e.target.value)}
                    placeholder="Concise question summary"
                    className="sm:col-span-2 px-4 py-2.5 rounded-xl border border-black/[0.12] text-[14px] focus:outline-none focus:ring-2 focus:ring-[#141414]"
                  />
                  <input
                    type="text"
                    value={newQueryTopic}
                    onChange={(e) => setNewQueryTopic(e.target.value)}
                    placeholder="Topic (e.g. HTTP & MCP)"
                    className="px-4 py-2.5 rounded-xl border border-black/[0.12] text-[14px] focus:outline-none focus:ring-2 focus:ring-[#141414]"
                  />
                </div>
                <textarea
                  rows={3}
                  required
                  value={newQueryBody}
                  onChange={(e) => setNewQueryBody(e.target.value)}
                  placeholder="Describe your integration, workflow, or policy constraint..."
                  className="w-full px-4 py-3 rounded-xl border border-black/[0.12] text-[14px] focus:outline-none focus:ring-2 focus:ring-[#141414]"
                />
                <div className="flex items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setShowNewQueryForm(false)}
                    className="px-4 py-2 rounded-xl text-[13.5px] font-medium text-[#525252] hover:text-[#141414] cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-xl bg-[#141414] text-white text-[13.5px] font-medium hover:bg-[#262626] cursor-pointer"
                  >
                    Submit query
                  </button>
                </div>
              </form>
            )}

            <div className="space-y-4">
              {filteredQueries.map((item) => {
                const isExpanded = expandedQueryId === item.id;
                return (
                  <div
                    key={item.id}
                    className="rounded-2xl bg-white border border-black/[0.08] p-6"
                  >
                    <button
                      type="button"
                      onClick={() => setExpandedQueryId(isExpanded ? null : item.id)}
                      className="w-full text-left flex items-start justify-between gap-4 cursor-pointer group"
                    >
                      <div>
                        <div className="flex flex-wrap items-center gap-2 text-[12.5px] text-[#737373]">
                          <span
                            className={`font-semibold ${
                              item.status === 'Answered'
                                ? 'text-emerald-700'
                                : 'text-amber-700'
                            }`}
                          >
                            {item.status}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="text-[#141414] font-medium">{item.topic}</span>
                          <span aria-hidden="true">·</span>
                          <span>Asked by {item.askedBy}</span>
                          <span aria-hidden="true">·</span>
                          <span>{item.createdAt}</span>
                        </div>
                        <h3 className="mt-2 text-[18px] font-semibold leading-[1.35] text-[#141414] group-hover:underline underline-offset-4">
                          {item.title}
                        </h3>
                      </div>

                      <span className="text-[#737373] shrink-0 mt-1">
                        {isExpanded ? (
                          <ChevronUp className="w-4 h-4" />
                        ) : (
                          <ChevronDown className="w-4 h-4" />
                        )}
                      </span>
                    </button>

                    {isExpanded && (
                      <div className="mt-4 space-y-4">
                        <p className="text-[14.5px] leading-[1.65] text-[#525252]">
                          {item.question}
                        </p>

                        {item.answer ? (
                          <div className="rounded-xl bg-[#fafafa] border border-emerald-200/80 p-4">
                            <div className="flex items-center gap-1.5 text-[12.5px] font-semibold text-emerald-800">
                              <CheckCircle2 className="w-4 h-4" />
                              <span>Verified solution · {item.answeredBy}</span>
                            </div>
                            <p className="mt-2 text-[14px] leading-[1.65] text-[#262626]">
                              {item.answer}
                            </p>
                          </div>
                        ) : (
                          <div className="rounded-xl bg-[#fafafa] border border-black/[0.06] p-4 text-[13.5px] text-[#666666]">
                            Awaiting solutions engineering or community response.
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
