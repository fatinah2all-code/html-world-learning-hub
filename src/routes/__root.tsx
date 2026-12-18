import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";
import { ArrowRight, Home } from "lucide-react";
import { Toaster } from "@/components/ui/sonner";
import { Header } from "@/components/gallery/Header";
import { Footer } from "@/components/gallery/Footer";
import { BackToTop } from "@/components/gallery/BackToTop";
import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";

function NotFoundComponent() {
  return (
    <div className="grid min-h-[70vh] place-items-center px-6 py-20">
      <div className="max-w-lg text-center">
        <p className="font-display text-8xl font-bold text-primary/15" dir="ltr">404</p>
        <h1 className="mt-2 text-3xl font-extrabold text-foreground">هذه الصفحة خارج عالمنا الرقمي</h1>
        <p className="mt-4 leading-8 text-muted-foreground">قد يكون الرابط تغيّر أو كُتب بشكل غير صحيح. يمكنك العودة إلى المعرض ومتابعة الاستكشاف.</p>
        <Link to="/" className="mt-7 inline-flex min-h-12 items-center gap-2 rounded-xl bg-primary px-6 font-bold text-primary-foreground">
          <Home className="size-4" aria-hidden="true" />
          العودة إلى الرئيسية
        </Link>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="grid min-h-[70vh] place-items-center px-6 py-20">
      <div className="max-w-lg text-center">
        <h1 className="text-3xl font-extrabold text-foreground">لم تظهر الصفحة كما ينبغي</h1>
        <p className="mt-4 leading-8 text-muted-foreground">حدث خطأ أثناء عرض المحتوى. أعيدي المحاولة، أو عودي إلى الصفحة الرئيسية.</p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <button onClick={() => { router.invalidate(); reset(); }} className="min-h-12 rounded-xl bg-primary px-6 font-bold text-primary-foreground">إعادة المحاولة</button>
          <Link to="/" className="inline-flex min-h-12 items-center gap-2 rounded-xl border border-border bg-card px-6 font-bold text-primary">
            <ArrowRight className="size-4" aria-hidden="true" />
            الصفحة الرئيسية
          </Link>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "HTML WORLD | عالم المواقع الإلكترونية" },
      { name: "description", content: "معرض رقمي لمشاريع طالبات المرحلة الثانوية، من الفكرة إلى الإبداع الرقمي." },
      { name: "author", content: "HTML WORLD" },
      { property: "og:title", content: "HTML WORLD | عالم المواقع الإلكترونية" },
      { property: "og:description", content: "اكتشفي مواقع وألعاب وتجارب رقمية من إبداع الطالبات." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Tajawal:wght@400;500;700;800;900&display=swap" },
      { rel: "icon", href: `${import.meta.env.BASE_URL}favicon.svg`, type: "image/svg+xml" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <head><HeadContent /></head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  return (
    <QueryClientProvider client={queryClient}>
      <Header />
      <main id="main-content"><Outlet /></main>
      <Footer />
      <BackToTop />
      <Toaster position="top-center" dir="rtl" richColors />
    </QueryClientProvider>
  );
}
