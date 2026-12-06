import { BrandLogo } from './BrandMark';

export type HeaderTheme = 'hero' | 'light' | 'sand' | 'dark';

interface HeaderProps {
  theme: HeaderTheme;
  onNavigateHome: (sectionId?: string) => void;
  onOpenCommunity: (sub?: 'blog' | 'forum' | 'queries') => void;
  onOpenDashboard: () => void;
  onOpenSignIn: () => void;
  isSignedIn: boolean;
  isSubPage?: boolean;
  activeCommunity?: boolean;
}

export function Header({
  theme,
  onNavigateHome,
  onOpenCommunity,
  onOpenDashboard,
  onOpenSignIn,
  isSignedIn,
  isSubPage = false,
  activeCommunity = false,
}: HeaderProps) {
  const effectiveTheme: HeaderTheme = isSubPage ? 'light' : theme;

  const containerClasses: Record<HeaderTheme, string> = {
    hero: 'bg-[#247be5]/85 backdrop-blur-md text-white border-b border-white/[0.10]',
    light: 'bg-white/95 backdrop-blur-md text-[#111111] border-b border-black/[0.06]',
    sand: 'bg-[#efe4d8]/95 backdrop-blur-md text-[#1c1917] border-b border-black/[0.06]',
    dark: 'bg-[#050505]/95 backdrop-blur-md text-white border-b border-white/[0.08]',
  };

  const buttonClasses: Record<HeaderTheme, string> = {
    hero: 'bg-white text-[#141414] hover:bg-white/90 rounded-full shadow-[0_6px_18px_rgba(9,32,78,0.16)]',
    light: 'bg-[#111111] text-white hover:bg-[#262626] rounded-xl',
    sand: 'bg-[#111111] text-white hover:bg-[#262626] rounded-xl',
    dark: 'bg-white text-[#111111] hover:bg-neutral-200 rounded-xl',
  };

  const linkClasses: Record<HeaderTheme, string> = {
    hero: 'text-white/85 hover:text-white',
    light: 'text-[#525252] hover:text-[#111111]',
    sand: 'text-[#44403c] hover:text-[#1c1917]',
    dark: 'text-neutral-400 hover:text-white',
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-200 ${containerClasses[effectiveTheme]}`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-[68px] flex items-center justify-between gap-8">
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            onNavigateHome();
          }}
          className="whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-current rounded-md"
          aria-label="Meridian home"
        >
          <BrandLogo
            markClassName={`w-8 h-8 sm:w-9 sm:h-9 ${
              effectiveTheme === 'light' || effectiveTheme === 'sand'
                ? 'text-[#247be5]'
                : 'text-white'
            }`}
            textClassName="text-[24px] sm:text-[26px] font-semibold tracking-[-0.03em]"
          />
        </a>

        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-7 text-[14px] font-medium"
        >
          <a
            href="#solutions"
            onClick={(e) => {
              e.preventDefault();
              onNavigateHome('solutions');
            }}
            className={`transition-colors whitespace-nowrap shrink-0 ${linkClasses[effectiveTheme]}`}
          >
            Solutions
          </a>
          <a
            href="#connectors"
            onClick={(e) => {
              e.preventDefault();
              onNavigateHome('connectors');
            }}
            className={`transition-colors whitespace-nowrap shrink-0 ${linkClasses[effectiveTheme]}`}
          >
            Connectors
          </a>
          <a
            href="#governance"
            onClick={(e) => {
              e.preventDefault();
              onNavigateHome('governance');
            }}
            className={`transition-colors whitespace-nowrap shrink-0 ${linkClasses[effectiveTheme]}`}
          >
            Governance
          </a>
          <a
            href="/community/blog"
            onClick={(e) => {
              e.preventDefault();
              onOpenCommunity('blog');
            }}
            className={`transition-colors whitespace-nowrap shrink-0 ${
              activeCommunity
                ? effectiveTheme === 'dark'
                  ? 'text-white underline underline-offset-4'
                  : 'text-[#111111] underline underline-offset-4'
                : linkClasses[effectiveTheme]
            }`}
          >
            Community
          </a>
        </nav>

        <div className="flex items-center gap-4 shrink-0">
          <a
            href="/community/blog"
            onClick={(e) => {
              e.preventDefault();
              onOpenCommunity('blog');
            }}
            className={`md:hidden text-[13.5px] font-medium whitespace-nowrap shrink-0 ${linkClasses[effectiveTheme]}`}
          >
            Community
          </a>

          {isSignedIn ? (
            <button
              type="button"
              onClick={onOpenDashboard}
              className={`px-4 py-2 rounded-xl text-[14px] font-medium transition-all duration-150 active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${buttonClasses[effectiveTheme]}`}
            >
              My workspace
            </button>
          ) : (
            <button
              type="button"
              onClick={onOpenSignIn}
              className={`px-4 py-2 rounded-xl text-[14px] font-medium transition-all duration-150 active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${buttonClasses[effectiveTheme]}`}
            >
              Sign in
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
