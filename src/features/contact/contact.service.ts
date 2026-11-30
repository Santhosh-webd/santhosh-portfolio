import emailjs from '@emailjs/browser';

import { env } from '@/config/env';

export async function sendContactMessage(form: HTMLFormElement): Promise<void> {
    const { serviceId, templateId, publicKey } = env.emailJs;

    if (!serviceId || !templateId || !publicKey) {
        throw new Error('EmailJS is not configured. See .env.example.');
    }

    await emailjs.sendForm(serviceId, templateId, form, { publicKey });
}
