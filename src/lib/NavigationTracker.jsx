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
    // Skip on cellular/metered connections to avoid burning mobile data.
    useEffect(() => {
        if (!isAuthenticated) return;

        // Network Information API: skip prefetch on cellular or save-data mode.
        const conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
        const isCellular = conn && (
            conn.saveData ||
            ['cellular', 'slow-2g', '2g', '3g'].includes(conn.effectiveType)
        );
        if (isCellular) return;

        queryClientInstance.prefetchQuery({
            queryKey: ['hospitals'],
            queryFn: () => base44.entities.Hospital.list(),
            staleTime: 5 * 60 * 1000,
        });
        // Reviews are unbounded — skip aggressive prefetch; let per-hospital
        // queries load on demand when the user opens a detail page.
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