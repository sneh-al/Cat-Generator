import { QueryClient } from "@tanstack/react-query";
import { createRouter as createTanStackRouter } from "@tanstack/react-router";
import { setupRouterSsrQueryIntegration } from "@tanstack/react-router-ssr-query";
import { DefaultCatchBoundary } from "./components/DefaultCatchBoundary";

import { routeTree } from "./routeTree.gen";

export function getRouter() {
	const queryClient = new QueryClient();

	const router = createTanStackRouter({
		routeTree,
		scrollRestoration: true,
		context: { queryClient },
		defaultPreload: "intent",
		defaultErrorComponent: DefaultCatchBoundary,
		defaultViewTransition: {
			// Only transition if the actual page path has changed
			types: ({ fromLocation, toLocation }) => {
				if (fromLocation?.pathname === toLocation?.pathname) return false;

				// 2. Track history state indexes to find movement direction
				const fromIndex = fromLocation?.state.__TSR_index ?? 0;
				const toIndex = toLocation?.state.__TSR_index ?? 0;

				// Return custom identifier types to use in CSS selectors
				return fromIndex > toIndex ? ["move-out"] : ["move-in"];
			},
		},
	});
	setupRouterSsrQueryIntegration({
		router,
		queryClient,
	});

	return router;
}

declare module "@tanstack/react-router" {
	interface Register {
		router: ReturnType<typeof getRouter>;
	}
}
