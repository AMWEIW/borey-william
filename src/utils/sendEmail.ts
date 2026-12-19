const EMAILJS_ENDPOINT = 'https://api.emailjs.com/api/v1.0/email/send';
const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';

export interface LeadEmailPayload {
  subject: string;
  from_name: string;
  replyto: string;
  botcheck: boolean;
  name: string;
  first_name: string;
  last_name: string;
  email: string;
  dial_code: string;
  phone: string;
  phone_full: string;
  country: string;
  budget: string;
  purpose: string;
  preferred_visit_date: string;
  consent: 'yes' | 'no';
  villa_interest: string;
  interest: string;
  variant: string;
  utm_source: string;
  utm_medium: string;
  utm_campaign: string;
  utm_content: string;
  utm_term: string;
  fbclid: string;
  ttclid: string;
  gclid: string;
  landing_url: string;
  referrer: string;
  submitted_at: string;
}

export type EmailProvider = 'emailjs' | 'web3forms';

function readEnv(value: string | undefined): string {
  const trimmed = (value || '').trim();
  if (!trimmed || /^your_.*_here$/i.test(trimmed)) {
    return '';
  }
  return trimmed;
}

function getEmailConfig() {
  return {
    emailjsServiceId: readEnv(import.meta.env.VITE_EMAILJS_SERVICE_ID),
    emailjsTemplateId: readEnv(import.meta.env.VITE_EMAILJS_TEMPLATE_ID),
    emailjsPublicKey: readEnv(import.meta.env.VITE_EMAILJS_PUBLIC_KEY),
    contactEmail: readEnv(import.meta.env.VITE_CONTACT_EMAIL),
    web3formsAccessKey: readEnv(import.meta.env.VITE_WEB3FORMS_ACCESS_KEY),
  };
}

function isEmailJsLimitError(status: number, message: string): boolean {
  if (status === 402 || status === 429) {
    return true;
  }
  return /limit|quota|exceeded|too many|upgrade|insufficient/i.test(message);
}

function formatEmailJsSummary(payload: LeadEmailPayload): {
  time: string;
  message: string;
} {
  const submittedDate = new Date(payload.submitted_at);
  const time = Number.isNaN(submittedDate.getTime())
    ? payload.submitted_at
    : submittedDate.toLocaleString('en-US', {
        dateStyle: 'medium',
        timeStyle: 'short',
      });

  const lines = [
    `Email: ${payload.email}`,
    `Phone / WhatsApp: ${payload.phone_full || payload.phone}`,
    `Country: ${payload.country}`,
    `Villa of interest: ${payload.villa_interest || 'Not specified'}`,
    `Preferred visit date: ${payload.preferred_visit_date || 'Not specified'}`,
    `Budget: ${payload.budget || 'Not specified'}`,
    `Purpose: ${payload.purpose || 'Not specified'}`,
  ];

  if (payload.interest) {
    lines.push(`Interest: ${payload.interest}`);
  }

  return {
    time,
    message: lines.join('\n'),
  };
}

async function sendViaEmailJs(
  payload: LeadEmailPayload,
  config: ReturnType<typeof getEmailConfig>,
): Promise<void> {
  const { time, message } = formatEmailJsSummary(payload);
  const res = await fetch(EMAILJS_ENDPOINT, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      service_id: config.emailjsServiceId,
      template_id: config.emailjsTemplateId,
      user_id: config.emailjsPublicKey,
      template_params: {
        ...payload,
        name: payload.name,
        email: payload.email,
        phone_full: payload.phone_full || payload.phone,
        country: payload.country,
        villa_interest: payload.villa_interest || 'Not specified',
        preferred_visit_date: payload.preferred_visit_date || 'Not specified',
        budget: payload.budget || 'Not specified',
        purpose: payload.purpose || 'Not specified',
        title: payload.subject,
        time,
        message,
        to_email: config.contactEmail || 'info@boreywilliams.com',
        to_name: 'Borey Williams',
        reply_to: payload.email,
        company_email: config.contactEmail || 'info@boreywilliams.com',
      },
    }),
  });

  const responseText = await res.text();
  if (!res.ok) {
    const error = new Error(
      responseText || `EmailJS error: ${res.status}`,
    ) as Error & { isLimit?: boolean };
    error.isLimit = isEmailJsLimitError(res.status, responseText);
    throw error;
  }
}

async function sendViaWeb3Forms(
  payload: LeadEmailPayload,
  accessKey: string,
): Promise<void> {
  const res = await fetch(WEB3FORMS_ENDPOINT, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({
      access_key: accessKey,
      ...payload,
    }),
  });

  const result = (await res.json()) as {
    success?: boolean;
    message?: string;
  };
  if (!res.ok || !result.success) {
    throw new Error(result.message || `Web3Forms error: ${res.status}`);
  }
}

/**
 * Send lead/appointment email using EmailJS first, falling back to Web3Forms
 * when EmailJS reaches its quota/rate limit or fails while Web3Forms is configured.
 */
export async function sendLeadEmail(
  payload: LeadEmailPayload,
): Promise<{ provider: EmailProvider }> {
  const config = getEmailConfig();
  const hasEmailJs = Boolean(
    config.emailjsServiceId &&
      config.emailjsTemplateId &&
      config.emailjsPublicKey,
  );
  const hasWeb3Forms = Boolean(config.web3formsAccessKey);

  if (!hasEmailJs && !hasWeb3Forms) {
    throw new Error(
      'Missing email configuration. Set VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID, VITE_EMAILJS_PUBLIC_KEY (and/or VITE_WEB3FORMS_ACCESS_KEY) in .env.local or deployment environment variables.',
    );
  }

  if (hasEmailJs) {
    try {
      await sendViaEmailJs(payload, config);
      return { provider: 'emailjs' };
    } catch (err) {
      if (!hasWeb3Forms) {
        throw err;
      }
      const isLimit =
        typeof err === 'object' &&
        err !== null &&
        'isLimit' in err &&
        Boolean((err as { isLimit?: boolean }).isLimit);
      console.warn(
        isLimit
          ? 'EmailJS limit reached; switching to Web3Forms.'
          : 'EmailJS request failed; falling back to Web3Forms.',
        err,
      );
      await sendViaWeb3Forms(payload, config.web3formsAccessKey);
      return { provider: 'web3forms' };
    }
  }

  await sendViaWeb3Forms(payload, config.web3formsAccessKey);
  return { provider: 'web3forms' };
}
