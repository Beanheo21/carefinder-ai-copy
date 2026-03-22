import { Link, useLocation, useNavigate } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Home, Search, AlertTriangle, Building2, Settings } from 'lucide-react';
import TermsAgreement from '@/components/TermsAgreement';
import { getNavDirection } from '@/lib/navHistory';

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
  const [direction, setDirection] = useState(0);
  const [prevPath, setPrevPath] = useState(location.pathname);
  const [termsAccepted, setTermsAccepted] = useState(() => {
    return localStorage.getItem('termsAccepted') === 'true';
  });
  // Track scroll position per tab in a ref (not state — no re-render needed)
  const tabScrollPositions = useRef({});

  // Sync dark class with system preference
  useEffect(() => {
    const applyTheme = (dark) => {
      document.documentElement.classList.toggle('dark', dark);
    };
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    applyTheme(mq.matches);
    const handler = (e) => applyTheme(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  // Prevent iOS bounce on body; allow scroll only inside main
  useEffect(() => {
    document.body.style.overscrollBehaviorY = 'none';
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overscrollBehaviorY = '';
      document.body.style.overflow = '';
    };
  }, []);

  useEffect(() => {
    const currentIndex = TAB_ITEMS.findIndex(item => item.name === currentPageName);
    const prevIndex = TAB_ITEMS.findIndex(item => prevPath.includes(item.name.toLowerCase()));

    if (currentIndex !== -1 && prevIndex !== -1) {
      setDirection(currentIndex > prevIndex ? 1 : -1);
    }
    setPrevPath(location.pathname);
  }, [location.pathname, currentPageName, prevPath]);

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

  const pageVariants = {
    initial: (direction) => ({
      x: direction > 0 ? '100%' : '-100%',
      opacity: 0
    }),
    animate: {
      x: 0,
      opacity: 1,
      transition: {
        type: 'tween',
        duration: 0.3,
        ease: 'easeOut'
      }
    },
    exit: (direction) => ({
      x: direction > 0 ? '-100%' : '100%',
      opacity: 0,
      transition: {
        type: 'tween',
        duration: 0.3,
        ease: 'easeIn'
      }
    })
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-slate-50 to-white dark:from-gray-950 dark:to-gray-900 overflow-x-hidden">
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
            className="h-full"
          >
            {children}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Bottom Tab Bar - only show on main tab pages */}
      {isTabPage && (
        <nav 
          className="fixed bottom-0 left-0 right-0 bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800 select-none z-50"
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
                  className={`flex flex-col items-center justify-center flex-1 h-full gap-1 transition-colors select-none ${
                    isActive
                      ? 'text-blue-600 dark:text-blue-400'
                      : 'text-gray-500 dark:text-gray-400'
                  }`}
                >
                  <Icon className={`w-6 h-6 ${isActive ? 'stroke-[2.5]' : ''}`} />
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