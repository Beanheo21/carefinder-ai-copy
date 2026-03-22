import { useEffect, useRef } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';
import { useAuth } from './AuthContext';
import { base44 } from '@/api/base44Client';
import { pagesConfig } from '@/pages.config';
import { pushNav, popNav, resetNav } from './navHistory';
import { queryClientInstance } from './query-client';

export default function NavigationTracker() {
    const location = useLocation();
    const { isAuthenticated } = useAuth();
    const navType = useNavigationType();
    const { Pages, mainPage } = pagesConfig;
    const mainPageKey = mainPage ?? Object.keys(Pages)[0];

    // Accurately track in-app navigation depth using React Router's action type.
    // PUSH = user navigated forward → increment depth.
    // POP  = browser/WebView back gesture or navigate(-1) → decrement depth.
    // REPLACE = same-level swap (tab double-tap, redirects) → depth unchanged.
    // This is the only reliable approach in a WebView where window.history.state
    // can be reset by the container shell.
    useEffect(() => {
        if (navType === 'PUSH') {
            pushNav();
        } else if (navType === 'POP') {
            popNav();
        }
        // REPLACE: no depth change
    }, [location.key, navType]);

    // Hard-reset when arriving at root via REPLACE (tab double-tap to Home)
    useEffect(() => {
        if (location.pathname === '/' && navType === 'REPLACE') resetNav();
    }, [location.key, navType]);

    // Pre-fetch hospitals data — the most expensive and most-visited query.
    // Also pre-warm the Reviews query so HospitalDetail opens instantly.
    useEffect(() => {
        if (!isAuthenticated) return;
        queryClientInstance.prefetchQuery({
            queryKey: ['hospitals'],
            queryFn: () => base44.entities.Hospital.list(),
            staleTime: 5 * 60 * 1000,
        });
        // Prefetch the reviews list (no hospital_id filter) so the cache is warm;
        // per-hospital review queries will still refine once on the detail page.
        queryClientInstance.prefetchQuery({
            queryKey: ['reviews'],
            queryFn: () => base44.entities.Review.list(),
            staleTime: 3 * 60 * 1000,
        });
    }, [isAuthenticated]);

    // Log user activity when navigating to a page
    useEffect(() => {
        const pathname = location.pathname;
        let pageName;

        if (pathname === '/' || pathname === '') {
            pageName = mainPageKey;
        } else {
            const pathSegment = pathname.replace(/^\//, '').split('/')[0];
            const pageKeys = Object.keys(Pages);
            const matchedKey = pageKeys.find(
                key => key.toLowerCase() === pathSegment.toLowerCase()
            );
            pageName = matchedKey || null;
        }

        if (isAuthenticated && pageName) {
            base44.appLogs.logUserInApp(pageName).catch(() => {});
        }
    }, [location, isAuthenticated, Pages, mainPageKey]);

    return null;
}