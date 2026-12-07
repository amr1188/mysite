import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { site } from '../data/site';
import SectionFrame from './SectionFrame';
import SectionHeader from './SectionHeader';
import SocialLinks from './SocialLinks';
import { ArrowIcon } from './Icons';

const EMPTY_FORM = { name: '', email: '', message: '' };
const FIELDS = ['name', 'email', 'message'];
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export default function Contact() {
  const { t } = useApp();
  const [values, setValues] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('');

  const validateField = (field, value) => {
    const trimmed = value.trim();
    if (!trimmed) return t.contact.errors.required;
    if (field === 'email' && !EMAIL_PATTERN.test(trimmed)) return t.contact.errors.email;
    return '';
  };

  const handleChange = (field) => (event) => {
    const value = event.target.value;
    setValues((current) => ({ ...current, [field]: value }));
    if (errors[field]) {
      setErrors((current) => ({ ...current, [field]: validateField(field, value) }));
    }
    if (status) setStatus('');
  };

  const handleBlur = (field) => () => {
    if (values[field].trim() || errors[field]) {
      setErrors((current) => ({ ...current, [field]: validateField(field, values[field]) }));
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const nextErrors = {};
    FIELDS.forEach((field) => {
      nextErrors[field] = validateField(field, values[field]);
    });
    setErrors(nextErrors);

    const firstInvalid = FIELDS.find((field) => nextErrors[field]);
    if (firstInvalid) {
      document.getElementById(firstInvalid)?.focus();
      setStatus('');
      return;
    }

    const name = values.name.trim();
    const email = values.email.trim();
    const message = values.message.trim();
    const subject = `${t.contact.subjectPrefix} ${name}`;
    const body = `${message}\n\n${name}\n${email}`;
    const mailto = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    setStatus(t.contact.status);
    window.location.href = mailto;
  };

  const fieldProps = (field) => ({
    id: field,
    name: field,
    value: values[field],
    onChange: handleChange(field),
    onBlur: handleBlur(field),
    'aria-invalid': errors[field] ? 'true' : undefined,
    'aria-describedby': `${field}-error`,
  });

  return (
    <SectionFrame id="contact" className="rs-section--alt" ariaLabelledby="contact-title">
      <div className="rs-wrap">
        <SectionHeader
          index={t.contact.index}
          label={t.contact.label}
          title={t.contact.title}
          lead={t.contact.lead}
          id="contact-title"
        />

        <div className="rs-contact">
          <div className="rs-contact__info">
            <dl className="rs-contact__rows" aria-label={t.contact.infoAria}>
              <div className="rs-contact__row">
                <dt className="rs-mono">{t.contact.emailLabel}</dt>
                <dd>
                  <a href={`mailto:${site.email}`}>{site.email}</a>
                </dd>
              </div>
              <div className="rs-contact__row">
                <dt className="rs-mono">{t.contact.phoneLabel}</dt>
                <dd className="rs-mono">
                  <a href={`tel:${site.phoneHref}`} dir="ltr">{site.phoneDisplay}</a>
                </dd>
              </div>
              <div className="rs-contact__row">
                <dt className="rs-mono">{t.contact.locationLabel}</dt>
                <dd>{t.contact.location}</dd>
              </div>
              <div className="rs-contact__row">
                <dt className="rs-mono">{t.contact.hoursLabel}</dt>
                <dd>{t.contact.hours}</dd>
              </div>
            </dl>

            <p className="rs-contact__note">{t.contact.note}</p>

            <div className="rs-contact__socials">
              <SocialLinks ariaLabel={t.ui.socialAria} />
            </div>
          </div>

          <form
            className="rs-form"
            id="contact-form"
            action={`mailto:${site.email}`}
            method="post"
            encType="text/plain"
            noValidate
            onSubmit={handleSubmit}
          >
            <div className="rs-field">
              <label htmlFor="name">{t.contact.form.name}</label>
              <input
                type="text"
                autoComplete="name"
                placeholder={t.contact.form.namePlaceholder}
                required
                {...fieldProps('name')}
              />
              <p className="rs-field__error" id="name-error" aria-live="polite">{errors.name || ''}</p>
            </div>

            <div className="rs-field">
              <label htmlFor="email">{t.contact.form.email}</label>
              <input
                type="email"
                autoComplete="email"
                dir="ltr"
                placeholder={t.contact.form.emailPlaceholder}
                required
                {...fieldProps('email')}
              />
              <p className="rs-field__error" id="email-error" aria-live="polite">{errors.email || ''}</p>
            </div>

            <div className="rs-field">
              <label htmlFor="message">{t.contact.form.message}</label>
              <textarea
                rows="5"
                placeholder={t.contact.form.messagePlaceholder}
                required
                {...fieldProps('message')}
              />
              <p className="rs-field__error" id="message-error" aria-live="polite">{errors.message || ''}</p>
            </div>

            <button type="submit" className="rs-btn rs-btn--signal rs-form__submit">
              <span>{t.contact.form.submit}</span>
              <ArrowIcon />
            </button>

            <p className="rs-form__status" id="form-status" role="status" aria-live="polite">
              {status}
            </p>
          </form>
        </div>
      </div>
    </SectionFrame>
  );
}
