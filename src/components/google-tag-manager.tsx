import Script from "next/script";

const GTM_ID = "GTM-TSRJ2Q9V";

/** Google Tag Manager. The `gtm.js` event is what fires the container's page-view triggers. */
export function GoogleTagManager() {
  return (
    <>
      <noscript>
        <iframe
          src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
          title="Google Tag Manager"
          height="0"
          width="0"
          className="hidden"
        />
      </noscript>
      <Script id="gtm-init">
        {`window.dataLayer = window.dataLayer || [];
window.dataLayer.push({ "gtm.start": new Date().getTime(), event: "gtm.js" });`}
      </Script>
      <Script id="gtm" src={`https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`} />
    </>
  );
}
