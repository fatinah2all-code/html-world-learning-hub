import { QueryClient } from "@tanstack/react-query";
import { createHashHistory, createRouter } from "@tanstack/react-router";
import { routeTree } from "./routeTree.gen";

export const getRouter = () => {
  // One client per request: a module-level QueryClient leaks cached data between SSR requests.
  const queryClient = new QueryClient();
  const isPagesBuild = import.meta.env["VITE_GITHUB_PAGES"] === "true";
  const usePagesHash = isPagesBuild && typeof window !== "undefined";
  // استخدمي المسار نفسه في SSR والمتصفح لمنع اختلاف الترطيب؛ الهاش يتولى مسارات Pages.
  const basepath = isPagesBuild ? "/" : import.meta.env.BASE_URL.replace(/\/$/, "") || "/";

  const router = createRouter({
    routeTree,
    context: { queryClient },
    basepath,
    ...(usePagesHash ? { history: createHashHistory() } : {}),
    scrollRestoration: true,
    defaultPendingComponent: () => <div className="grid min-h-[55vh] place-items-center text-muted-foreground" role="status">نحضّر إبداعات الطالبات...</div>,
    defaultPreloadStaleTime: 0,
  });

  return router;
};
