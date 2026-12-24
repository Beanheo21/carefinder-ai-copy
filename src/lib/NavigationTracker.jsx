import { useEffect, useRef } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';
import { useAuth } from './AuthContext';
import { base44 } from '@/api/base44Client';
import { pagesConfig } from '@/pages.config';
import { pushPath, popPath, resetPath } from './navHistory';
import { queryClientInstance } from './query-client';
import { fetchHospitals, HOSPITALS_QUERY_KEY } from '@/hooks/useHospitals';

export default function NavigationTracker() {
    const location = useLocation();
    const { isAuthenticated } = useAuth();
    const navType = useNavigationType();
    const { Pages, mainPage } = pagesConfig;
    const mainPageKey = mainPage ?? Object.keys(Pages)[0];

    // Track the actual visited path stack using React Router's action type.
    // PUSH = user navigated forward → record this path so the back button
    //        can return here directly (not via browser navigate(-1), which
    //        the WebView's history-state resets make unreliable).
    // POP  = browser/WebView back gesture happened outside our own back
    //        button → keep our stack in sync by popping too.
    // REPLACE = same-level swap (tab double-tap, redirects) → stack unchanged.
    useEffect(() => {
        if (navType === 'PUSH') {
            pushPath(location.pathname + location.search);
        } else if (navType === 'POP') {
            popPath();
        }
        // REPLACE: stack unchanged
    }, [location.key, navType]);

    // Hard-reset when arriving at root via REPLACE (tab double-tap to Home)
    useEffect(() => {
        if (location.pathname === '/' && navType === 'REPLACE') resetPath('/');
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
            queryKey: HOSPITALS_QUERY_KEY,
            queryFn: fetchHospitals,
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