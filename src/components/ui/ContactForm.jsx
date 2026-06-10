import { useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { FiSend } from 'react-icons/fi';
import { sendContactEmail } from '../../services/mail';
import { useToast } from '../../hooks/useToast';
import Button from '../common/Button';

const cooldownMs = 5000;

function FieldError({ message }) {
  return message ? <p className="mt-1 text-sm font-semibold text-copper">{message}</p> : null;
}

function ContactForm() {
  const { t } = useTranslation();
  const { showToast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const lastSubmitRef = useRef(0);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({ mode: 'onBlur' });

  const onSubmit = async (values) => {
    if (values.company) return;
    const now = Date.now();
    if (now - lastSubmitRef.current < cooldownMs) {
      showToast('error', t('contact.spam'));
      return;
    }

    setIsSubmitting(true);
    lastSubmitRef.current = now;
    try {
      await sendContactEmail(values);
      showToast('success', t('contact.success'));
      reset();
    } catch (error) {
      showToast('error', error.message.includes('configured') ? t('contact.configError') : t('contact.error'));
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputClass =
    'focus-ring mt-2 w-full rounded-md border border-ink/15 bg-white px-4 py-3 text-ink placeholder:text-charcoal/45';

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="rounded-md bg-white p-6 shadow-soft" noValidate>
      <div className="hidden" aria-hidden="true">
        <label htmlFor="company">Company</label>
        <input id="company" tabIndex="-1" autoComplete="off" {...register('company')} />
      </div>
      <div className="grid gap-5 md:grid-cols-2">
        <label className="font-bold text-ink">
          {t('contact.fields.name')}
          <input className={inputClass} {...register('name', { required: t('contact.validation.name') })} />
          <FieldError message={errors.name?.message} />
        </label>
        <label className="font-bold text-ink">
          {t('contact.fields.email')}
          <input
            className={inputClass}
            type="email"
            {...register('email', {
              required: t('contact.validation.email'),
              pattern: { value: /^\S+@\S+\.\S+$/, message: t('contact.validation.emailInvalid') },
            })}
          />
          <FieldError message={errors.email?.message} />
        </label>
        <label className="font-bold text-ink">
          {t('contact.fields.phone')}
          <input className={inputClass} type="tel" {...register('phone', { required: t('contact.validation.phone') })} />
          <FieldError message={errors.phone?.message} />
        </label>
        <label className="font-bold text-ink">
          {t('contact.fields.subject')}
          <input className={inputClass} {...register('subject', { required: t('contact.validation.subject') })} />
          <FieldError message={errors.subject?.message} />
        </label>
      </div>
      <label className="mt-5 block font-bold text-ink">
        {t('contact.fields.message')}
        <textarea
          className={`${inputClass} min-h-40 resize-y`}
          {...register('message', {
            required: t('contact.validation.message'),
            minLength: { value: 12, message: t('contact.validation.messageShort') },
          })}
        />
        <FieldError message={errors.message?.message} />
      </label>
      <Button type="submit" className="mt-6 w-full md:w-auto" disabled={isSubmitting}>
        <FiSend aria-hidden="true" />
        {isSubmitting ? t('contact.sending') : t('contact.submit')}
      </Button>
    </form>
  );
}

export default ContactForm;
