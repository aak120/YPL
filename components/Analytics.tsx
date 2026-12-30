import Script from "next/script";
import { gaMeasurementId } from "@/lib/analytics";

/**
 * Google Analytics 4, loaded only on public pages (never in /admin) and only
 * when GA_MEASUREMENT_ID is set. Google Signals and ad personalisation are off.
 */
export function Analytics() {
  const id = gaMeasurementId();
  if (!id) return null;
  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${id}`} strategy="afterInteractive" />
      <Script id="ga-init" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${id}',{allow_google_signals:false,allow_ad_personalization_signals:false});`}
      </Script>
    </>
  );
}
