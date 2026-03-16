import { Inter } from "next/font/google";
import "./globals.css";
import { getMetadata } from "../lib/getMetadata";
import { SpeedInsights } from "@vercel/speed-insights/next";
import Script from "next/script"; // ✅ Import Next.js Script component

export const metadata = getMetadata();

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>{metadata.title}</title>
        <link rel="canonical" href="https://canvashack.com" />
        <meta name="description" content={metadata.description} />
        <meta name="keywords" content={metadata.keywords.join(", ")} />
        <meta name="language" content="English" />
        <meta name="author" content={metadata.author} />
        <meta property="og:title" content={metadata.openGraph.title} />
        <meta property="og:description" content={metadata.openGraph.description} />
        <meta property="og:type" content={metadata.openGraph.type} />
        <meta property="og:url" content={metadata.openGraph.url} />
        <meta property="og:image" content={metadata.openGraph.images[0].url} />
        <meta name="robots" content="index, follow" />
        <link
          rel="stylesheet"
          href="https://data.canvashack.com/all.css"
        />
        <link rel="icon" href="/favicon.ico" />
        <link rel="shortcut icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/icon.png" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://rsms.me/" />
        <link rel="stylesheet" href="https://rsms.me/inter/inter.css" />

        {/* Google Analytics */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-KLT0LCCW9D"
          strategy="afterInteractive"
        />
        <Script
          id="gtag-init"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
             window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());

              gtag('config', 'G-KLT0LCCW9D');
            `,
          }}
        />


        <Script
          id="ttclid-save"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html: `
      (function () {
        try {
          var p = new URLSearchParams(location.search);
          var cid = p.get('ttclid');
          if (!cid) return;
          try { localStorage.setItem('ttclid', cid); } catch (e) {}
          var parts = [
            'ttclid='+encodeURIComponent(cid),
            'Domain=.canvashack.com',
            'Path=/',
            'Max-Age=2592000',
            'SameSite=Lax'
          ];
          if (location.protocol === 'https:') parts.push('Secure');
          document.cookie = parts.join('; ');
        } catch (e) {}
      })();
    `,
          }}
        />

        {/* Meta Ads Pixel */}
        <Script
          id="meta-pixel"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window, document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq('init', '1318220983298255');
fbq('track', 'PageView');
fbq('track', 'ViewContent');
            `,
          }}
        />

        {/* TikTok Pixel */}
        <Script
          id="tiktok-pixel"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              !function (w, d, t) {
                w.TiktokAnalyticsObject=t;var ttq=w[t]=w[t]||[];
                ttq.methods=["page","track","identify","instances","debug","on","off","once","ready","alias","group","enableCookie","disableCookie","holdConsent","revokeConsent","grantConsent"];
                ttq.setAndDefer=function(t,e){t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}};
                for(var i=0;i<ttq.methods.length;i++)ttq.setAndDefer(ttq,ttq.methods[i]);
                ttq.instance=function(t){for(var e=ttq._i[t]||[],n=0;n<ttq.methods.length;n++)ttq.setAndDefer(e,ttq.methods[n]);return e};
                ttq.load=function(e,n){
                  var r="https://analytics.tiktok.com/i18n/pixel/events.js",o=n&&n.partner;
                  ttq._i=ttq._i||{},ttq._i[e]=[],ttq._i[e]._u=r,ttq._t=ttq._t||{},ttq._t[e]=+new Date,
                  ttq._o=ttq._o||{},ttq._o[e]=n||{};
                  n=document.createElement("script");
                  n.type="text/javascript",n.async=!0,n.src=r+"?sdkid="+e+"&lib="+t;
                  e=document.getElementsByTagName("script")[0];
                  e.parentNode.insertBefore(n,e)
                };
                ttq.load('D53JFBJC77U0DP19BFLG');
                ttq.page();
              }(window, document, 'ttq');
            `,
          }}
        />

        {/* TikTok click tracking (purchase + download) */}
        <Script
          id="ttq-click-events"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
(function () {
  function getCookie(n){
    var m = document.cookie.match(new RegExp('(?:^| )'+n+'=([^;]+)'));
    return m ? decodeURIComponent(m[1]) : null;
  }

  function closest(el, sel){
    while (el && el.nodeType === 1) { if (el.matches(sel)) return el; el = el.parentElement; }
    return null;
  }

  document.addEventListener('click', function (e) {
    if (!window.ttq) return;
    var buy = closest(e.target, '[data-ttq="purchase"]');
    if (buy) {
      var value    = parseFloat(buy.getAttribute('data-amount')) || undefined;
      var currency = (buy.getAttribute('data-currency') || '').toUpperCase() || undefined;
      var plan     = buy.getAttribute('data-plan') || undefined;
      var pid      = buy.getAttribute('data-product-id') || plan || 'plan';
      var payload = {
        value: value,
        currency: currency,
        contents: [{ content_id: pid, content_type: 'product', content_name: plan, quantity: 1 }],
        description: 'Stripe Checkout via API',
        external_id: getCookie('aid') || undefined,
        ttclid:    getCookie('ttclid') || undefined 
      };
      ttq.track('InitiateCheckout', payload);
      return;
    }

    var dl = closest(e.target, 'a[href*="chromewebstore.google.com"], [data-ttq="download"]');
  if (dl) {
    var value    = parseFloat(dl.getAttribute('data-amount')) || undefined;
    var currency = (dl.getAttribute('data-currency') || '').toUpperCase() || undefined;
    var plan     = dl.getAttribute('data-plan') || 'Download';
    var pid      = dl.getAttribute('data-product-id') || plan || 'download';
    var payload = {
      value: value,
      currency: currency,
      contents: [{ content_id: pid, content_type: 'product', content_name: plan, quantity: 1 }],
      description: 'Extension Download',
      external_id: getCookie('aid') || undefined,
      ttclid:    getCookie('ttclid') || undefined 
    };
    ttq.track('Download', payload);
    return;
  }
  }, true);

  // persist ttclid (unchanged)
  try {
    var p = new URLSearchParams(location.search); var cid = p.get('ttclid'); if (!cid) return;
    try { localStorage.setItem('ttclid', cid); } catch (e) {}
    var parts = ['ttclid='+encodeURIComponent(cid), 'Domain=.canvashack.com', 'Path=/', 'Max-Age=2592000', 'SameSite=Lax'];
    if (location.protocol === 'https:') parts.push('Secure');
    document.cookie = parts.join('; ');
  } catch (e) {}
})();
`}} />

      </head>
      <body suppressHydrationWarning>
        {children}
        <SpeedInsights />
      </body>
    </html>
  );
}