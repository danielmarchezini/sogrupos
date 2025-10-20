import { useEffect } from "react";
import { useLocation } from "react-router-dom";

declare global {
  interface Window {
    fbq?: (...args: any[]) => void;
    _fbq?: any;
  }
}

export function useFacebookPixel(pixelId?: string) {
  const location = useLocation();

  useEffect(() => {
    if (!pixelId || pixelId.trim() === "") return;

    // Load Facebook Pixel
    const script = document.createElement("script");
    script.innerHTML = `
      !function(f,b,e,v,n,t,s)
      {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
      n.callMethod.apply(n,arguments):n.queue.push(arguments)};
      if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
      n.queue=[];t=b.createElement(e);t.async=!0;
      t.src=v;s=b.getElementsByTagName(e)[0];
      s.parentNode.insertBefore(t,s)}(window, document,'script',
      'https://connect.facebook.net/en_US/fbevents.js');
      fbq('init', '${pixelId}');
      fbq('track', 'PageView');
    `;
    document.head.appendChild(script);

    return () => {
      document.head.removeChild(script);
    };
  }, [pixelId]);

  // Track page views
  useEffect(() => {
    if (!pixelId || !window.fbq) return;
    
    window.fbq("track", "PageView");
  }, [location, pixelId]);
}

export function trackPixelEvent(eventName: string, params?: Record<string, any>) {
  if (window.fbq) {
    window.fbq("track", eventName, params);
  }
}
