import { useEffect } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';
import { useAuth } from './AuthContext';
import { base44 } from '@/api/base44Client';
import { pagesConfig } from '@/pages.config';
import { pushPath, popPath, resetPath } from './navHistory';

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

    // No eager hospital prefetch: hospitals are now fetched per-screen and
    // scoped to the user's location (a server-side box), so there is nothing
    // big to warm up. Prefetching the whole table here was what froze the app
    // in the background on navigation.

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