export type HeroVariantKey = 'a' | 'b' | 'c';

export interface AttributionData {
  variant: HeroVariantKey;
  landing_url: string;
  referrer: string;
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_content?: string;
  utm_term?: string;
  fbclid?: string;
  ttclid?: string;
  gclid?: string;
}

const ATTRIBUTION_PARAMS = [
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_content',
  'utm_term',
  'fbclid',
  'ttclid',
  'gclid',
] as const;

export function resolveVariant(
  search: string,
  fallback: HeroVariantKey = 'a',
): HeroVariantKey {
  const v = new URLSearchParams(search).get('v');
  return v === 'a' || v === 'b' || v === 'c' ? v : fallback;
}

export function captureAttribution(): AttributionData {
  let stored: Partial<AttributionData> = {};
  try {
    stored = JSON.parse(
      sessionStorage.getItem('bw.attribution') || '{}',
    ) as Partial<AttributionData>;
  } catch {
    stored = {};
  }

  const params = new URLSearchParams(window.location.search);
  const resolved = resolveVariant(window.location.search);

  const data: AttributionData = {
    variant: params.has('v') ? resolved : (stored.variant ?? resolved),
    landing_url: stored.landing_url ?? window.location.href,
    referrer: stored.referrer ?? document.referrer,
  };

  for (const key of ATTRIBUTION_PARAMS) {
    const val = params.get(key) ?? stored[key];
    if (val) {
      data[key] = val;
    }
  }

  try {
    sessionStorage.setItem('bw.attribution', JSON.stringify(data));
  } catch {
    // Ignore storage errors in private browsing
  }

  return data;
}

export function getAttribution(): AttributionData {
  try {
    const raw = sessionStorage.getItem('bw.attribution');
    if (raw) {
      const parsed = JSON.parse(raw) as AttributionData;
      if (parsed && parsed.variant) {
        return parsed;
      }
    }
  } catch {
    // Fall through to capture
  }
  return captureAttribution();
}

export function setInterest(interest: string) {
  try {
    sessionStorage.setItem('bw.interest', interest);
  } catch {
    // Ignore storage errors
  }
  window.dispatchEvent(
    new CustomEvent('bw:interest', { detail: { interest } }),
  );
}

export function setVillaInterest(villa: string) {
  try {
    sessionStorage.setItem('bw.villa_interest', villa);
  } catch {
    // Ignore storage errors
  }
  window.dispatchEvent(
    new CustomEvent('bw:villa-interest', { detail: { villa } }),
  );
}
