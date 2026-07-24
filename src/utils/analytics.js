// React utility to initialize scripts dynamically on app load
import { env } from '../config/env';

export const initAnalytics = () => {
  if (!env.IS_PRODUCTION || typeof window === 'undefined') return;

  // 1. Google Analytics 4
  if (env.VITE_GOOGLE_ANALYTICS_ID) {
    const script = document.createElement('script');
    script.src = `https://www.googletagmanager.com/gtag/js?id=${env.VITE_GOOGLE_ANALYTICS_ID}`;
    script.async = true;
    document.head.appendChild(script);

    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    window.gtag = gtag;
    gtag('js', new Date());
    gtag('config', env.VITE_GOOGLE_ANALYTICS_ID);
  }

  // 2. Meta Pixel (Placeholder)
  // ...

  // 3. Microsoft Clarity (Placeholder)
  // ...
};
