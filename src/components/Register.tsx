import { useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import {
  DIAL_CODES,
  OTHER_COUNTRIES,
  PRIORITY_COUNTRIES,
} from '../data/countries';
import {
  BUDGET_OPTIONS,
  FORM_COPY,
  PREFERRED_PROJECT_OPTIONS,
  PURPOSE_OPTIONS,
  VISITOR_TYPE_OPTIONS,
} from '../data/site';
import { VILLAS } from '../data/villas';
import { getAttribution } from '../utils/attribution';
import { sendLeadEmail, type LeadEmailPayload } from '../utils/sendEmail';

interface RegisterProps {
  onSuccess: () => void;
  onError?: () => void;
  onBack?: () => void;
  appointmentMode?: boolean;
  imageOverlay?: ReactNode;
}

const CURRENT_DATE = (() => {
  const date = new Date();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${date.getFullYear()}-${month}-${day}`;
})();

type FieldName =
  | 'first_name'
  | 'last_name'
  | 'email'
  | 'dial_code'
  | 'phone'
  | 'country'
  | 'number_of_visitors'
  | 'preferred_visit_date'
  | 'preferred_project'
  | 'villa_interest'
  | 'visitor_type'
  | 'consent';

export function Register({
  onSuccess,
  onError,
  onBack,
  appointmentMode = false,
  imageOverlay,
}: RegisterProps) {
  const formRef = useRef<HTMLFormElement>(null);
  const mountedAtRef = useRef<number>(0);
  const formStartedRef = useRef(false);

  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [dialCode, setDialCode] = useState('855');
  const [phone, setPhone] = useState('');
  const [country, setCountry] = useState('');
  const [preferredProject, setPreferredProject] = useState(() => {
    try {
      return (
        sessionStorage.getItem('bw.project') || 'Borey Williams Angkor Chey'
      );
    } catch {
      return 'Borey Williams Angkor Chey';
    }
  });
  const [villaInterest, setVillaInterest] = useState(() => {
    try {
      return sessionStorage.getItem('bw.villa_interest') || '';
    } catch {
      return '';
    }
  });
  const [preferredVisitDate, setPreferredVisitDate] = useState('');
  const [numberOfVisitors, setNumberOfVisitors] = useState('1');
  const [visitorType, setVisitorType] = useState('Visiting Alone');
  const [additionalMessage, setAdditionalMessage] = useState('');
  const [budget, setBudget] = useState('');
  const [purpose, setPurpose] = useState('');
  const [consent, setConsent] = useState(false);

  const [interest, setInterest] = useState(() => {
    try {
      return sessionStorage.getItem('bw.interest') || '';
    } catch {
      return '';
    }
  });
  const [errors, setErrors] = useState<Partial<Record<FieldName, string>>>({});
  const [formError, setFormError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    mountedAtRef.current = Date.now();

    const onVillaInterest = (e: Event) => {
      const villa = (e as CustomEvent<{ villa: string }>).detail?.villa || '';
      setVillaInterest(villa);
      setInterest((prev) => prev || 'floor-plans');
    };
    const onInterest = (e: Event) => {
      const next =
        (e as CustomEvent<{ interest: string }>).detail?.interest || '';
      setInterest(next);
    };

    window.addEventListener('bw:villa-interest', onVillaInterest);
    window.addEventListener('bw:interest', onInterest);
    return () => {
      window.removeEventListener('bw:villa-interest', onVillaInterest);
      window.removeEventListener('bw:interest', onInterest);
    };
  }, []);

  const validateField = (name: FieldName, value: string | boolean): string => {
    if (name === 'consent') {
      return value ? '' : FORM_COPY.errors.consent;
    }
    const trimmed = String(value).trim();
    if (name === 'preferred_visit_date') {
      if (!appointmentMode && !trimmed) return '';
      if (!trimmed || trimmed < CURRENT_DATE) {
        return 'Choose a visit date today or later.';
      }
      return '';
    }
    if (name === 'number_of_visitors') {
      if (!appointmentMode && !trimmed) return '';
      const count = Number(trimmed);
      if (!Number.isFinite(count) || count < 1) {
        return FORM_COPY.errors.visitors;
      }
      return '';
    }
    if (!trimmed) {
      return FORM_COPY.errors.required;
    }
    if (name === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmed)) {
      return FORM_COPY.errors.email;
    }
    if (name === 'phone' && !/^[\d\s().+-]{5,20}$/.test(trimmed)) {
      return FORM_COPY.errors.phone;
    }
    return '';
  };

  const setFieldError = (name: FieldName, msg: string) => {
    setErrors((prev) => {
      if (prev[name] === msg) return prev;
      return { ...prev, [name]: msg };
    });
  };

  const handleFocusIn = (e: React.FocusEvent<HTMLFormElement>) => {
    const target = e.target;
    if (
      !formStartedRef.current &&
      (target instanceof HTMLInputElement ||
        target instanceof HTMLSelectElement ||
        target instanceof HTMLTextAreaElement) &&
      target.type !== 'hidden'
    ) {
      formStartedRef.current = true;
      window.dispatchEvent(new CustomEvent('bw:form-start'));
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;
    setFormError('');

    const checks: Array<{
      name: FieldName;
      value: string | boolean;
      id: string;
    }> = [
      { name: 'first_name', value: firstName, id: 'first_name' },
      { name: 'last_name', value: lastName, id: 'last_name' },
      { name: 'email', value: email, id: 'email' },
      { name: 'country', value: country, id: 'country' },
      { name: 'dial_code', value: dialCode, id: 'dial_code' },
      { name: 'phone', value: phone, id: 'phone' },
      {
        name: 'preferred_project',
        value: preferredProject,
        id: 'preferred_project',
      },
      {
        name: 'villa_interest',
        value: villaInterest || (appointmentMode ? '' : 'Not specified'),
        id: 'villa_interest',
      },
      {
        name: 'number_of_visitors',
        value: numberOfVisitors,
        id: 'number_of_visitors',
      },
      {
        name: 'preferred_visit_date',
        value: preferredVisitDate,
        id: 'preferred_visit_date',
      },
      { name: 'visitor_type', value: visitorType, id: 'visitor_type' },
      { name: 'consent', value: consent, id: 'consent' },
    ];

    const nextErrors: Partial<Record<FieldName, string>> = {};
    let firstInvalidId: string | null = null;

    for (const check of checks) {
      const msg = validateField(check.name, check.value);
      nextErrors[check.name] = msg;
      if (msg && !firstInvalidId) {
        firstInvalidId = check.id;
      }
    }

    setErrors(nextErrors);

    if (firstInvalidId) {
      document.getElementById(firstInvalidId)?.focus();
      return;
    }

    if ((Date.now() - mountedAtRef.current) / 1000 < 4) {
      setFormError(FORM_COPY.errors.tooFast);
      return;
    }

    const attribution = getAttribution();
    const cleanDial = dialCode.replace(/\D/g, '');
    const cleanPhone = phone.replace(/\D/g, '').replace(/^0+/, '');
    const phoneFull =
      cleanDial && cleanPhone ? `+${cleanDial}${cleanPhone}` : '';

    const form = formRef.current;
    if (!form) return;

    const botField = new FormData(form).get('bot-field');
    if (String(botField || '').trim()) {
      return;
    }

    const selectedHouseName =
      VILLAS.find((v) => v.id === villaInterest)?.name ||
      (villaInterest === 'custom-home'
        ? 'Custom Home Service'
        : villaInterest || 'Not specified');

    const fullName = `${firstName.trim()} ${lastName.trim()}`.trim();
    const subjectParts = [
      appointmentMode
        ? 'Borey Williams Visit Request'
        : 'Borey Williams Property Inquiry',
      fullName,
    ];
    if (selectedHouseName !== 'Not specified') {
      subjectParts.push(selectedHouseName);
    }

    const payload: LeadEmailPayload = {
      subject: subjectParts.join(' — '),
      from_name: 'Borey Williams Website',
      replyto: email.trim(),
      botcheck: false,
      name: fullName,
      first_name: firstName.trim(),
      last_name: lastName.trim(),
      email: email.trim(),
      dial_code: dialCode,
      phone: phone.trim(),
      phone_full: phoneFull,
      country,
      preferred_project: preferredProject || 'Not specified',
      villa_interest: selectedHouseName,
      preferred_visit_date: preferredVisitDate || 'Not specified',
      number_of_visitors: numberOfVisitors || '1',
      visitor_type: visitorType || 'Visiting Alone',
      additional_message: additionalMessage.trim() || 'None',
      budget: budget || 'Not specified',
      purpose: purpose || 'Not specified',
      consent: consent ? 'yes' : 'no',
      interest,
      variant: attribution.variant || '',
      utm_source: attribution.utm_source || '',
      utm_medium: attribution.utm_medium || '',
      utm_campaign: attribution.utm_campaign || '',
      utm_content: attribution.utm_content || '',
      utm_term: attribution.utm_term || '',
      fbclid: attribution.fbclid || '',
      ttclid: attribution.ttclid || '',
      gclid: attribution.gclid || '',
      landing_url: attribution.landing_url || '',
      referrer: attribution.referrer || '',
      submitted_at: new Date().toISOString(),
    };

    setIsSubmitting(true);
    try {
      await sendLeadEmail(payload);
      try {
        sessionStorage.setItem(
          'bw.lead',
          JSON.stringify({
            at: Date.now(),
            villa: selectedHouseName,
            project: preferredProject,
            preferred_visit_date: preferredVisitDate,
            visitors: numberOfVisitors,
            visitor_type: visitorType,
          }),
        );
      } catch {
        // Ignore storage errors
      }
      onSuccess();
    } catch (err) {
      console.error(err);
      setIsSubmitting(false);
      setFormError(FORM_COPY.errors.generic);
      onError?.();
    }
  };

  return (
    <section className="section is-flush register" id="register">
      <div className="split">
        <div className="split-media register-media">
          <picture className="photo">
            <img
              src="/_astro/register-interior-banner.webp"
              alt="A completed Borey Williams villa interior"
              loading="lazy"
              decoding="async"
              fetchPriority="auto"
              data-image="full-width"
              data-image-fit="cover"
              data-image-pos="center"
              width={1600}
              height={1066}
            />
          </picture>
          {imageOverlay && (
            <div className="register-image-overlay">{imageOverlay}</div>
          )}
        </div>

        <div className="split-body register-body">
          <div className="register-panel">
            {onBack && (
              <p className="register-back">
                <a
                  className="link"
                  href="/"
                  onClick={(e) => {
                    e.preventDefault();
                    onBack();
                  }}
                >
                  ← Back to Home
                </a>
              </p>
            )}
            <h2 className="section-title is-left">
              {appointmentMode ? 'SCHEDULE A VISIT' : 'INQUIRE & REGISTER'}
            </h2>
            <p className="register-subtitle">
              {appointmentMode
                ? 'Choose your preferred project, house model, and visit date. Our Phnom Penh sales team will confirm your private tour.'
                : 'Request official floor plans, current pricing, and the foreign ownership guide, or arrange a visit.'}
            </p>
            <form
              ref={formRef}
              className="form"
              data-min-seconds="4"
              method="POST"
              name="bw-visit-inquiry"
              noValidate
              onFocus={handleFocusIn}
              onSubmit={handleSubmit}
            >
              <p className="form-hp" aria-hidden="true">
                <label>
                  Do not fill this in:{' '}
                  <input name="bot-field" tabIndex={-1} autoComplete="off" />
                </label>
              </p>

              <div className="form-row is-two">
                <div
                  className={`field${errors.first_name ? ' is-invalid' : ''}`}
                >
                  <input
                    id="first_name"
                    name="first_name"
                    type="text"
                    autoComplete="given-name"
                    required
                    placeholder=" "
                    value={firstName}
                    aria-invalid={errors.first_name ? 'true' : undefined}
                    aria-describedby={
                      errors.first_name ? 'first_name-error' : undefined
                    }
                    onChange={(e) => {
                      const val = e.target.value;
                      setFirstName(val);
                      if (errors.first_name) {
                        setFieldError(
                          'first_name',
                          validateField('first_name', val),
                        );
                      }
                    }}
                    onBlur={(e) =>
                      setFieldError(
                        'first_name',
                        validateField('first_name', e.target.value),
                      )
                    }
                  />
                  <label htmlFor="first_name">First Name</label>
                  <p
                    className="field-error"
                    id="first_name-error"
                    aria-live="polite"
                  >
                    {errors.first_name || ''}
                  </p>
                </div>

                <div
                  className={`field${errors.last_name ? ' is-invalid' : ''}`}
                >
                  <input
                    id="last_name"
                    name="last_name"
                    type="text"
                    autoComplete="family-name"
                    required
                    placeholder=" "
                    value={lastName}
                    aria-invalid={errors.last_name ? 'true' : undefined}
                    aria-describedby={
                      errors.last_name ? 'last_name-error' : undefined
                    }
                    onChange={(e) => {
                      const val = e.target.value;
                      setLastName(val);
                      if (errors.last_name) {
                        setFieldError(
                          'last_name',
                          validateField('last_name', val),
                        );
                      }
                    }}
                    onBlur={(e) =>
                      setFieldError(
                        'last_name',
                        validateField('last_name', e.target.value),
                      )
                    }
                  />
                  <label htmlFor="last_name">Last Name</label>
                  <p
                    className="field-error"
                    id="last_name-error"
                    aria-live="polite"
                  >
                    {errors.last_name || ''}
                  </p>
                </div>
              </div>

              <div className="form-row is-two">
                <div className={`field${errors.email ? ' is-invalid' : ''}`}>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    inputMode="email"
                    required
                    placeholder=" "
                    value={email}
                    aria-invalid={errors.email ? 'true' : undefined}
                    aria-describedby={errors.email ? 'email-error' : undefined}
                    onChange={(e) => {
                      const val = e.target.value;
                      setEmail(val);
                      if (errors.email) {
                        setFieldError('email', validateField('email', val));
                      }
                    }}
                    onBlur={(e) =>
                      setFieldError(
                        'email',
                        validateField('email', e.target.value),
                      )
                    }
                  />
                  <label htmlFor="email">Email Address</label>
                  <p className="field-error" id="email-error" aria-live="polite">
                    {errors.email || ''}
                  </p>
                </div>

                <div
                  className={`field is-select${
                    errors.country ? ' is-invalid' : ''
                  }`}
                >
                  <select
                    id="country"
                    name="country"
                    autoComplete="country-name"
                    required
                    value={country}
                    aria-invalid={errors.country ? 'true' : undefined}
                    aria-describedby={
                      errors.country ? 'country-error' : undefined
                    }
                    onChange={(e) => {
                      const val = e.target.value;
                      setCountry(val);
                      setFieldError('country', validateField('country', val));
                    }}
                    onBlur={(e) =>
                      setFieldError(
                        'country',
                        validateField('country', e.target.value),
                      )
                    }
                  >
                    <option value="" disabled>
                      Select
                    </option>
                    {PRIORITY_COUNTRIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                    <hr />
                    {OTHER_COUNTRIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                  <label htmlFor="country">Country</label>
                  <p
                    className="field-error"
                    id="country-error"
                    aria-live="polite"
                  >
                    {errors.country || ''}
                  </p>
                </div>
              </div>

              <div className="form-row is-phone">
                <div
                  className={`field is-select is-dial${
                    errors.dial_code ? ' is-invalid' : ''
                  }`}
                >
                  <select
                    id="dial_code"
                    name="dial_code"
                    autoComplete="tel-country-code"
                    required
                    value={dialCode}
                    onChange={(e) => {
                      setDialCode(e.target.value);
                      if (errors.dial_code) {
                        setFieldError(
                          'dial_code',
                          validateField('dial_code', e.target.value),
                        );
                      }
                    }}
                  >
                    {DIAL_CODES.map((opt) => (
                      <option
                        key={`${opt.label}-${opt.value}`}
                        value={opt.value}
                      >
                        {opt.label}
                      </option>
                    ))}
                  </select>
                  <label htmlFor="dial_code">Country Code</label>
                </div>

                <div className={`field${errors.phone ? ' is-invalid' : ''}`}>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel-national"
                    inputMode="tel"
                    required
                    placeholder=" "
                    value={phone}
                    aria-invalid={errors.phone ? 'true' : undefined}
                    aria-describedby={errors.phone ? 'phone-error' : undefined}
                    onChange={(e) => {
                      const val = e.target.value;
                      setPhone(val);
                      if (errors.phone) {
                        setFieldError('phone', validateField('phone', val));
                      }
                    }}
                    onBlur={(e) =>
                      setFieldError(
                        'phone',
                        validateField('phone', e.target.value),
                      )
                    }
                  />
                  <label htmlFor="phone">Phone Number</label>
                  <p className="field-error" id="phone-error" aria-live="polite">
                    {errors.phone || ''}
                  </p>
                </div>
              </div>

              <div className="form-row is-two">
                <div
                  className={`field is-select${
                    errors.preferred_project ? ' is-invalid' : ''
                  }`}
                >
                  <select
                    id="preferred_project"
                    name="preferred_project"
                    required
                    value={preferredProject}
                    onChange={(e) => {
                      setPreferredProject(e.target.value);
                      setFieldError(
                        'preferred_project',
                        validateField('preferred_project', e.target.value),
                      );
                    }}
                  >
                    {PREFERRED_PROJECT_OPTIONS.map((proj) => (
                      <option key={proj} value={proj}>
                        {proj}
                      </option>
                    ))}
                  </select>
                  <label htmlFor="preferred_project">Preferred Project</label>
                  <p className="field-error" aria-live="polite">
                    {errors.preferred_project || ''}
                  </p>
                </div>

                <div
                  className={`field is-select${
                    errors.villa_interest ? ' is-invalid' : ''
                  }`}
                >
                  <select
                    id="villa_interest"
                    name="villa_interest"
                    required={appointmentMode}
                    value={villaInterest}
                    aria-invalid={errors.villa_interest ? 'true' : undefined}
                    onChange={(e) => {
                      setVillaInterest(e.target.value);
                      if (errors.villa_interest) {
                        setFieldError(
                          'villa_interest',
                          validateField('villa_interest', e.target.value),
                        );
                      }
                    }}
                  >
                    <option value="">Select house type</option>
                    {VILLAS.map((villa) => (
                      <option key={villa.id} value={villa.id}>
                        {villa.name} ({villa.category})
                      </option>
                    ))}
                    <option value="custom-home">Custom Home Service</option>
                    <option value="Not sure yet">Not sure yet</option>
                  </select>
                  <label htmlFor="villa_interest">Preferred House Type</label>
                  <p className="field-error" aria-live="polite">
                    {errors.villa_interest || ''}
                  </p>
                </div>
              </div>

              <div className="form-row is-three">
                <div
                  className={`field${
                    errors.preferred_visit_date ? ' is-invalid' : ''
                  }`}
                >
                  <input
                    id="preferred_visit_date"
                    name="preferred_visit_date"
                    type="date"
                    min={CURRENT_DATE}
                    required={appointmentMode}
                    value={preferredVisitDate}
                    aria-invalid={
                      errors.preferred_visit_date ? 'true' : undefined
                    }
                    onChange={(e) => {
                      setPreferredVisitDate(e.target.value);
                      setFieldError(
                        'preferred_visit_date',
                        validateField('preferred_visit_date', e.target.value),
                      );
                      setFormError('');
                    }}
                  />
                  <label htmlFor="preferred_visit_date">Visit Date</label>
                  <p className="field-error" aria-live="polite">
                    {errors.preferred_visit_date || ''}
                  </p>
                </div>

                <div
                  className={`field${
                    errors.number_of_visitors ? ' is-invalid' : ''
                  }`}
                >
                  <input
                    id="number_of_visitors"
                    name="number_of_visitors"
                    type="number"
                    min={1}
                    max={20}
                    required={appointmentMode}
                    placeholder=" "
                    value={numberOfVisitors}
                    aria-invalid={errors.number_of_visitors ? 'true' : undefined}
                    onChange={(e) => {
                      setNumberOfVisitors(e.target.value);
                      setFieldError(
                        'number_of_visitors',
                        validateField('number_of_visitors', e.target.value),
                      );
                    }}
                  />
                  <label htmlFor="number_of_visitors">Number of Visitors</label>
                  <p className="field-error" aria-live="polite">
                    {errors.number_of_visitors || ''}
                  </p>
                </div>

                <div
                  className={`field is-select${
                    errors.visitor_type ? ' is-invalid' : ''
                  }`}
                >
                  <select
                    id="visitor_type"
                    name="visitor_type"
                    value={visitorType}
                    onChange={(e) => {
                      setVisitorType(e.target.value);
                      setFieldError(
                        'visitor_type',
                        validateField('visitor_type', e.target.value),
                      );
                    }}
                  >
                    {VISITOR_TYPE_OPTIONS.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                  <label htmlFor="visitor_type">Visitor Type</label>
                </div>
              </div>

              <div className="form-row is-two">
                <div className="field is-select">
                  <select
                    id="budget"
                    name="budget"
                    value={budget}
                    onChange={(e) => setBudget(e.target.value)}
                  >
                    <option value="">Optional</option>
                    {BUDGET_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                  <label htmlFor="budget">Estimated Budget</label>
                </div>

                <div className="field is-select">
                  <select
                    id="purpose"
                    name="purpose"
                    value={purpose}
                    onChange={(e) => setPurpose(e.target.value)}
                  >
                    <option value="">Optional</option>
                    {PURPOSE_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                  <label htmlFor="purpose">Purpose</label>
                </div>
              </div>

              <div className="field is-textarea">
                <textarea
                  id="additional_message"
                  name="additional_message"
                  rows={3}
                  placeholder=" "
                  value={additionalMessage}
                  onChange={(e) => setAdditionalMessage(e.target.value)}
                />
                <label htmlFor="additional_message">
                  Additional Message (optional)
                </label>
              </div>

              <div
                className={`field is-check${
                  errors.consent ? ' is-invalid' : ''
                }`}
              >
                <label className="check">
                  <input
                    id="consent"
                    name="consent"
                    type="checkbox"
                    value="yes"
                    required
                    checked={consent}
                    aria-invalid={errors.consent ? 'true' : undefined}
                    aria-describedby={
                      errors.consent ? 'consent-error' : undefined
                    }
                    onChange={(e) => {
                      const checked = e.target.checked;
                      setConsent(checked);
                      setFieldError(
                        'consent',
                        validateField('consent', checked),
                      );
                    }}
                  />
                  <span>
                    I agree to be contacted by Borey Williams regarding my
                    inquiry or property visit, and I accept the{' '}
                    <a href="/privacy" target="_blank" rel="noopener">
                      Privacy Policy
                    </a>
                    .
                  </span>
                </label>
                <p className="field-error" id="consent-error" aria-live="polite">
                  {errors.consent || ''}
                </p>
              </div>

              <p className="form-error" role="alert" hidden={!formError}>
                {formError}
              </p>

              <button
                className="btn is-block form-submit"
                type="submit"
                disabled={isSubmitting}
                aria-busy={isSubmitting ? 'true' : undefined}
              >
                <span>
                  {isSubmitting
                    ? FORM_COPY.sending
                    : appointmentMode
                      ? 'SCHEDULE MY VISIT'
                      : 'REQUEST FLOOR PLANS & DETAILS'}
                </span>
              </button>
              <p className="small form-note">
                {appointmentMode
                  ? 'Our sales team will confirm your preferred visit date and time.'
                  : 'No spam. Our team replies promptly, usually within one business day.'}
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
