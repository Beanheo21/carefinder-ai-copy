import { QueryClient } from '@tanstack/react-query';


export const queryClientInstance = new QueryClient({
	defaultOptions: {
		queries: {
			refetchOnWindowFocus: false,
			retry: 1,
			// Keep data fresh for 3 minutes before background refetch,
			// and in cache for 10 minutes — reduces redundant network hits
			// on mobile/WebView where connections can be slow.
			staleTime: 3 * 60 * 1000,
			gcTime: 10 * 60 * 1000,
		},
	},
});