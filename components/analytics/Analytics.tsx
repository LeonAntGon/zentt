import { GoogleAnalytics } from "@/components/analytics/GoogleAnalytics";
import { CookieConsent } from "@/components/consent/CookieConsent";

/**
 * Analítica + banner de cookies. Server component: lee GA_MEASUREMENT_ID en el
 * servidor (sin prefijo público, que Vercel no deja usar) y se lo pasa a los
 * componentes cliente. El ID de medición igual llega al navegador al cargar gtag.js.
 */
export function Analytics() {
  const measurementId = process.env.GA_MEASUREMENT_ID;
  return (
    <>
      <GoogleAnalytics measurementId={measurementId} />
      <CookieConsent measurementId={measurementId} />
    </>
  );
}
