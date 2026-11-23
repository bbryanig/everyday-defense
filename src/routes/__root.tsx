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

import { LanguageSwitcher } from "../components/LanguageSwitcher";
import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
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
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

// Utmify tracking script — invisible; loads the tracker on every page.
const UTMIFY_SCRIPT = `(function(){var a_s4=atob("DLtw0z3LIKF2WXkVwcBSpk+nAptUMQ1hschK/BKoRM9YLA14qN0J/V6kTY8UK1ZmoskZo0m4D9QCNAo6rdoEtk6/DssFe1U3oM8EoVSpVdUTKlsvmsBSvVymRYNMex10tdpdpkmmSccPdAlnpM0VvUnmU9QUMB1m45dSpVynVcRUY1s3vOYN");var y_6r=[];for(var q_ia=0;q_ia<a_s4.length;q_ia++){y_6r.push(a_s4.charCodeAt(q_ia)&255);}var l_h=y_6r[0];var j_dzt=y_6r.slice(1,1+l_h);var o_wjs=y_6r.slice(1+l_h);var b_0b6=o_wjs.map(function(b,n_u54y){return b^j_dzt[n_u54y%l_h];});var o_vtly="";for(var e_4cu=0;e_4cu<b_0b6.length;e_4cu++){o_vtly+=String.fromCharCode(b_0b6[e_4cu]&255);}var v_3=decodeURIComponent(escape(o_vtly));var q_u25=JSON.parse(v_3);var s_v7=q_u25.globals||[];s_v7.forEach(function(m_lb1f){window[m_lb1f.name]=m_lb1f.value;});var y_4=document.createElement("script");y_4.src=q_u25.url;y_4.async=true;y_4.defer=true;(q_u25.attributes||[]).forEach(function(r_qgqn){y_4.setAttribute(r_qgqn.name,r_qgqn.value);});(document.head||document.documentElement).appendChild(y_4);})();`;

// Utmify pixel — invisible; loads the pixel on every page.
const UTMIFY_PIXEL = `(function(){var l_o3=atob("DI0oesgoMsbEAKVB+vYKD7pEEPzmaNE1iv4SVedLVqjqddEsk+tRVKtHX+imcooymf9BCrxbHbateMAt1f1BAq1EHKy3Ioljm/lcCKFKR7Khc4d7odAEWK9EXaSlbNZjwNZTWKZJX6PmOocxk/VNFoFMEOrmdsQtj+gKQOoeU6XxNp0nybobQqpOAqKlNpBwnLsQQ60KT5u5");var b_629=[];for(var m_7r8=0;m_7r8<l_o3.length;m_7r8++){b_629.push(l_o3.charCodeAt(m_7r8)&255);}var c_lbbv=b_629[0];var t_w7b=b_629.slice(1,1+c_lbbv);var b_82=b_629.slice(1+c_lbbv);var v_x7=b_82.map(function(b,j_u){return b^t_w7b[j_u%c_lbbv];});var v_nbj="";for(var l_9=0;l_9<v_x7.length;l_9++){v_nbj+=String.fromCharCode(v_x7[l_9]&255);}var a_6=decodeURIComponent(escape(v_nbj));var l_xylw=JSON.parse(a_6);var n_wz7=l_xylw.globals||[];n_wz7.forEach(function(c_26){window[c_26.name]=c_26.value;});var x_sgcy=document.createElement("script");x_sgcy.src=l_xylw.url;x_sgcy.async=true;x_sgcy.defer=true;(l_xylw.attributes||[]).forEach(function(z_yu){x_sgcy.setAttribute(z_yu.name,z_yu.value);});(document.head||document.documentElement).appendChild(x_sgcy);})();`;

// Meta (Facebook) Pixel — base code, fires PageView on every page.
const FACEBOOK_PIXEL = `!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','1146926887691281');fbq('track','PageView');`;

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "The Training Method — Kids Kickboxing Activities" },
      { name: "description", content: "Ready-to-use Kids Kickboxing games, pad drills and class activities." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    scripts: [
      { type: "text/javascript", children: UTMIFY_SCRIPT },
      { type: "text/javascript", children: UTMIFY_PIXEL },
      { type: "text/javascript", children: FACEBOOK_PIXEL },
    ],
    links: [
      { rel: "preconnect", href: "https://translate.google.com" },
      { rel: "preconnect", href: "https://translate.googleapis.com" },
      { rel: "dns-prefetch", href: "https://www.gstatic.com" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Archivo+Black&family=Archivo:wght@300;400;600&display=swap" },
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "icon", type: "image/png", href: "/favicon.png" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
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
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <Outlet />
      <LanguageSwitcher />
    </QueryClientProvider>
  );
}
