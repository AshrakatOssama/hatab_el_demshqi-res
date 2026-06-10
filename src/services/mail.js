import emailjs from '@emailjs/browser';

export const mailConfig = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID,
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
};

export const isMailConfigured = () => Boolean(mailConfig.serviceId && mailConfig.templateId && mailConfig.publicKey);

export const sendContactEmail = (payload) => {
  if (!isMailConfigured()) {
    return Promise.reject(new Error('EmailJS is not configured.'));
  }

  return emailjs.send(mailConfig.serviceId, mailConfig.templateId, payload, {
    publicKey: mailConfig.publicKey,
  });
};