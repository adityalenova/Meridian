import { useEffect, useState } from 'react';
import { useAuth } from './contexts/AuthContext';
import { Header, type HeaderTheme } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { WorkspaceShowcase } from './components/WorkspaceShowcase';
import { ConnectorNetwork } from './components/ConnectorNetwork';
import { GovernanceSection } from './components/GovernanceSection';
import { TeamBuildsMarquee } from './components/TeamBuildsMarquee';
import { BlogHighlightsSection } from './components/BlogHighlightsSection';
import { UsbStackSection } from './components/UsbStackSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { FaqFooterSection, type LegalRoute } from './components/FaqFooterSection';
import { LegalPage } from './components/LegalPage';
import { GetInTouchPage } from './pages/GetInTouchPage';
import { SignInPage } from './pages/SignInPage';
import { DashboardPage } from './pages/DashboardPage';
import { CommunityPage, type CommunitySubPage } from './pages/CommunityPage';

type AppRoute =
  | 'home'
  | 'contact'
  | 'signin'
  | 'dashboard'
  | 'community-blog'
  | 'community-forum'
  | 'community-queries'
  | LegalRoute;

function getRouteFromPath(pathname: string): AppRoute {
  const clean = pathname.replace(/\/+$/, '');
  if (clean === '/get-in-touch') return 'contact';
  if (clean === '/sign-in') return 'signin';
  if (clean === '/dashboard') return 'dashboard';
  if (clean === '/community' || clean === '/community/blog') return 'community-blog';
  if (clean === '/community/forum') return 'community-forum';
  if (clean === '/community/queries') return 'community-queries';
  if (clean === '/privacy-policy') return 'privacy';
  if (clean === '/terms-of-service') return 'terms';
  if (clean === '/cookies-policy') return 'cookies';
  return 'home';
}

function getPathForRoute(route: AppRoute): string {
  if (route === 'contact') return '/get-in-touch';
  if (route === 'signin') return '/sign-in';
  if (route === 'dashboard') return '/dashboard';
  if (route === 'community-blog') return '/community/blog';
  if (route === 'community-forum') return '/community/forum';
  if (route === 'community-queries') return '/community/queries';
  if (route === 'privacy') return '/privacy-policy';
  if (route === 'terms') return '/terms-of-service';
  if (route === 'cookies') return '/cookies-policy';
  return '/';
}

function getCommunitySubPage(route: AppRoute): CommunitySubPage {
  if (route === 'community-forum') return 'forum';
  if (route === 'community-queries') return 'queries';
  return 'blog';
}

export default function App() {
  const { user, signingIn, signInWithGoogle } = useAuth();
  const [route, setRoute] = useState<AppRoute>(() =>
    getRouteFromPath(window.location.pathname),
  );
  const [headerTheme, setHeaderTheme] = useState<HeaderTheme>('hero');
  const [prefilledEmail, setPrefilledEmail] = useState('');
  const [selectedBlogId, setSelectedBlogId] = useState<string | null>(null);

  useEffect(() => {
    const handlePopState = () => {
      setRoute(getRouteFromPath(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    if (route !== 'home') {
      setHeaderTheme('light');
      return;
    }

    const updateHeaderTheme = () => {
      const probeY = 72;
      const heroEl = document.getElementById('hero');
      const connectorsEl = document.getElementById('connectors');
      const governanceEl = document.getElementById('governance');

      if (governanceEl) {
        const rect = governanceEl.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom > probeY) {
          setHeaderTheme('dark');
          return;
        }
      }

      if (connectorsEl) {
        const rect = connectorsEl.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom > probeY) {
          setHeaderTheme('sand');
          return;
        }
      }

      if (heroEl) {
        const rect = heroEl.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom > probeY) {
          setHeaderTheme('hero');
          return;
        }
      }

      setHeaderTheme('light');
    };

    updateHeaderTheme();
    window.addEventListener('scroll', updateHeaderTheme, { passive: true });
    window.addEventListener('resize', updateHeaderTheme, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateHeaderTheme);
      window.removeEventListener('resize', updateHeaderTheme);
    };
  }, [route]);

  const navigateTo = (target: AppRoute, sectionId?: string) => {
    const nextPath = getPathForRoute(target);
    if (window.location.pathname !== nextPath) {
      window.history.pushState({}, '', nextPath);
    }
    setRoute(target);

    if (target === 'home' && sectionId) {
      window.requestAnimationFrame(() => {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleOpenCommunity = (sub: CommunitySubPage = 'blog', articleId: string | null = null) => {
    setSelectedBlogId(articleId);
    if (sub === 'forum') {
      navigateTo('community-forum');
    } else if (sub === 'queries') {
      navigateTo('community-queries');
    } else {
      navigateTo('community-blog');
    }
  };

  const handleHeroGoogleAction = async () => {
    if (user) {
      navigateTo('dashboard');
      return;
    }
    const signedInUser = await signInWithGoogle();
    if (signedInUser) {
      navigateTo('dashboard');
    } else {
      navigateTo('signin');
    }
  };

  const handleOpenGetInTouch = (email?: string) => {
    if (email) {
      setPrefilledEmail(email);
    }
    navigateTo('contact');
  };

  const isCommunityRoute =
    route === 'community-blog' || route === 'community-forum' || route === 'community-queries';

  if (route === 'dashboard') {
    return (
      <DashboardPage
        onNavigateHome={() => navigateTo('home')}
        onNavigateGetInTouch={() => handleOpenGetInTouch()}
        onRequireSignIn={() => navigateTo('signin')}
      />
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#141414]">
      <Header
        theme={headerTheme}
        isSubPage={route !== 'home'}
        isSignedIn={Boolean(user)}
        activeCommunity={isCommunityRoute}
        onNavigateHome={(sectionId) => navigateTo('home', sectionId)}
        onOpenCommunity={(sub) => handleOpenCommunity(sub ?? 'blog', null)}
        onOpenDashboard={() => navigateTo('dashboard')}
        onOpenSignIn={() => navigateTo('signin')}
      />

      {route === 'home' && (
        <main className="flex-1">
          <HeroSection
            isSignedIn={Boolean(user)}
            signingIn={signingIn}
            userEmail={user?.email}
            onGoogleSignInOrDashboard={() => void handleHeroGoogleAction()}
            onOpenGetInTouch={handleOpenGetInTouch}
            onOpenLegal={(legal) => navigateTo(legal)}
          />
          <WorkspaceShowcase />
          <ConnectorNetwork />
          <GovernanceSection />
          <TeamBuildsMarquee />
          <BlogHighlightsSection
            onOpenArticle={(articleId) => handleOpenCommunity('blog', articleId)}
            onOpenAllBlogs={() => handleOpenCommunity('blog', null)}
          />
          <UsbStackSection />
          <TestimonialsSection />
          <FaqFooterSection
            onOpenLegal={(legal) => navigateTo(legal)}
            onOpenCommunity={(sub) => handleOpenCommunity(sub, null)}
          />
        </main>
      )}

      {isCommunityRoute && (
        <CommunityPage
          activeSubPage={getCommunitySubPage(route)}
          selectedArticleId={selectedBlogId}
          onSelectSubPage={(sub) => handleOpenCommunity(sub, null)}
          onSelectArticle={(articleId) => setSelectedBlogId(articleId)}
          onNavigateHome={() => navigateTo('home')}
        />
      )}

      {route === 'contact' && (
        <GetInTouchPage
          initialEmail={prefilledEmail}
          onNavigateHome={() => navigateTo('home')}
          onNavigateDashboard={() => navigateTo('dashboard')}
          onNavigateSignIn={() => navigateTo('signin')}
        />
      )}

      {route === 'signin' && (
        <SignInPage
          onNavigateHome={() => navigateTo('home')}
          onNavigateDashboard={() => navigateTo('dashboard')}
          onOpenGetInTouch={(email) => handleOpenGetInTouch(email)}
          onOpenLegal={(legal) => navigateTo(legal)}
        />
      )}

      {(route === 'privacy' || route === 'terms' || route === 'cookies') && (
        <LegalPage
          route={route}
          onNavigateHome={() => navigateTo('home')}
          onSwitchLegal={(legal) => navigateTo(legal)}
        />
      )}
    </div>
  );
}
