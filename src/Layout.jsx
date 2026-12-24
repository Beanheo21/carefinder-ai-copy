import { Link, useLocation, useNavigate } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Home, Search, AlertTriangle, Building2, Settings } from 'lucide-react';
import TermsAgreement from '@/components/TermsAgreement';
import { getNavDirection } from '@/lib/navHistory';
import { useAccessibilitySettings } from '@/hooks/useAccessibilitySettings';

const TAB_ITEMS = [
  { name: 'Home', icon: Home, label: 'Home' },
  { name: 'FindCare', icon: Search, label: 'Find Care' },
  { name: 'Emergency', icon: AlertTriangle, label: 'Emergency' },
  { name: 'Hospitals', icon: Building2, label: 'Hospitals' },
  { name: 'Settings', icon: Settings, label: 'Settings' },
];

export default function Layout({ children, currentPageName }) {
  const location = useLocation();
  const navigate = useNavigate();
  const [direction, setDirection] = useState(1);
  const [termsAccepted, setTermsAccepted] = useState(() => {
    return localStorage.getItem('termsAccepted') === 'true';
  });
  // Track scroll position per tab in a ref (not state — no re-render needed)
  const tabScrollPositions = useRef({});

  const { settings: a11y } = useAccessibilitySettings();

  // Sync dark class with the user's theme preference — 'system' follows the
  // OS setting live, 'light'/'dark' pin it regardless of OS preference.
  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const applyTheme = () => {
      const dark = a11y.theme === 'system' ? mq.matches : a11y.theme === 'dark';
      document.documentElement.classList.toggle('dark', dark);
    };
    applyTheme();
    if (a11y.theme === 'system') {
      mq.addEventListener('change', applyTheme);
      return () => mq.removeEventListener('change', applyTheme);
    }
  }, [a11y.theme]);

  // Apply text-size and high-contrast preferences as classes on <html>
  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove('text-size-large', 'text-size-xlarge');
    if (a11y.textSize === 'large') root.classList.add('text-size-large');
    if (a11y.textSize === 'xlarge') root.classList.add('text-size-xlarge');
    root.classList.toggle('high-contrast', !!a11y.highContrast);
  }, [a11y.textSize, a11y.highContrast]);

  // Prevent iOS bounce on body; allow scroll only inside main
  useEffect(() => {
    document.body.style.overscrollBehaviorY = 'none';
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overscrollBehaviorY = '';
      document.body.style.overflow = '';
    };
  }, []);

  // Sync direction from the nav-history tracker on every route change
  useEffect(() => {
    setDirection(getNavDirection());
  }, [location.key]);

  // Restore scroll position carried in Router location state
  useEffect(() => {
    const savedScrollY = location.state?.scrollY;
    if (savedScrollY != null) {
      requestAnimationFrame(() => {
        const main = document.querySelector('main');
        if (main) main.scrollTop = savedScrollY;
      });
    }
  }, [location.key]);

  const handleAcceptTerms = () => {
    localStorage.setItem('termsAccepted', 'true');
    setTermsAccepted(true);
  };

  const isTabPage = TAB_ITEMS.some(item => item.name === currentPageName);

  if (!termsAccepted) {
    return <TermsAgreement onAccept={handleAcceptTerms} />;
  }

  // Smooth, consistent page transition — a gentle fade + lift + subtle scale
  // on every navigation (feels polished whether you tap a tab or go back).
  // Honors reduced-motion by collapsing to a quick fade.
  const reduceMotion = typeof window !== 'undefined'
    && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

  const pageVariants = reduceMotion
    ? {
        initial: { opacity: 0 },
        animate: { opacity: 1, transition: { duration: 0.15 } },
        exit: { opacity: 0, transition: { duration: 0.1 } },
      }
    : {
        initial: { opacity: 0, y: 10, scale: 0.99 },
        animate: {
          opacity: 1, y: 0, scale: 1,
          transition: { duration: 0.32, ease: [0.22, 1, 0.36, 1] },
        },
        exit: {
          opacity: 0, y: -8, scale: 0.995,
          transition: { duration: 0.18, ease: [0.4, 0, 1, 1] },
        },
      };

  return (
    <div className="h-screen flex flex-col bg-background overflow-x-hidden">
      <style>{`
        body { overscroll-behavior-y: none; overflow: hidden; }
        button, a, nav, [role="button"] {
          -webkit-touch-callout: none;
          -webkit-user-select: none;
          user-select: none;
        }
        p, span, h1, h2, h3, h4, h5, h6, li, td, th, article {
          -webkit-user-select: text;
          user-select: text;
        }
      `}</style>
      {/* Main Content — only this element scrolls */}
      <main 
        className="flex-1 overflow-y-auto"
        style={{ 
          paddingBottom: isTabPage ? 'calc(env(safe-area-inset-bottom) + 4rem)' : '0',
          WebkitOverflowScrolling: 'touch',
          overscrollBehaviorY: 'contain',
        }}
      >
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={location.pathname}
            custom={direction}
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="min-h-full"
          >
            {children}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Bottom Tab Bar - only show on main tab pages */}
      {isTabPage && (
        <nav 
          className="fixed bottom-0 left-0 right-0 bg-card border-t border-border select-none z-50"
          style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
        >
          <div className="flex items-center justify-around h-16 px-2">
            {TAB_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = currentPageName === item.name;

              const handleTabPress = (e) => {
                e.preventDefault();
                const main = document.querySelector('main');

                if (isActive) {
                  // Double-tap active tab → scroll to top and reset to tab root
                  if (main) main.scrollTop = 0;
                  tabScrollPositions.current[item.name] = 0;
                  navigate(createPageUrl(item.name), { replace: true, state: { scrollY: 0 } });
                } else {
                  // Save current scroll before leaving
                  if (main) tabScrollPositions.current[currentPageName] = main.scrollTop;

                  // Navigate to the tab root — always a fresh push so the browser
                  // back button / WebView back gesture returns to the previous tab.
                  // Deep links work because each tab root is a real history entry.
                  navigate(createPageUrl(item.name), {
                    state: { scrollY: tabScrollPositions.current[item.name] ?? 0 },
                  });
                }
              };

              return (
                <Link
                  key={item.name}
                  to={createPageUrl(item.name)}
                  onClick={handleTabPress}
                  aria-label={item.label}
                  aria-current={isActive ? 'page' : undefined}
                  className={`group flex flex-col items-center justify-center flex-1 h-full gap-1 transition-colors select-none active:scale-90 ${
                    isActive
                      ? 'text-primary'
                      : 'text-muted-foreground'
                  }`}
                  style={{ transition: 'color 0.2s ease, transform 0.15s ease' }}
                >
                  <Icon className={`w-6 h-6 transition-transform duration-200 group-hover:scale-110 ${isActive ? 'stroke-[2.5] scale-110' : ''}`} />
                  <span className={`text-xs font-medium ${isActive ? 'font-semibold' : ''}`}>
                    {item.label}
                  </span>
                </Link>
              );
            })}
          </div>
        </nav>
      )}
    </div>
  );
}