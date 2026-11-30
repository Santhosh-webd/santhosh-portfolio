'use client';

import { useState, type FormEvent } from 'react';
import Swal from 'sweetalert2';

import { sendContactMessage } from './contact.service';

export function ContactForm() {
    const [isSending, setIsSending] = useState(false);

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        const form = event.currentTarget;

        setIsSending(true);

        try {
            await sendContactMessage(form);
            // Cleared only on success, so a failed send does not lose the visitor's message.
            form.reset();
            void Swal.fire({
                title: 'Message Sent!',
                text: 'Thanks for reaching out. I’ll get back to you shortly.',
                icon: 'success',
                timer: 2500,
                showConfirmButton: false,
                color: '#000'
            });
        } catch (error) {
            console.error('Contact form submission failed', error);
            void Swal.fire({
                title: 'Send Failed',
                text: 'Please try again later.',
                icon: 'error',
                timer: 3000,
                showConfirmButton: false,
                color: '#000'
            });
        } finally {
            setIsSending(false);
        }
    };

    return (
        <form id="contactform" onSubmit={handleSubmit}>
            <label htmlFor="user_email" data-aos="fade-up">
                Email Address
            </label>
            <input
                id="user_email"
                type="email"
                name="user_email"
                placeholder="Enter your email"
                autoComplete="email"
                data-aos="fade-up"
                required
            />
            <label htmlFor="user_name" data-aos="fade-up">
                Your Name
            </label>
            <input
                id="user_name"
                type="text"
                name="user_name"
                placeholder="Enter your name"
                autoComplete="name"
                data-aos="fade-up"
                required
            />
            <label htmlFor="message" data-aos="fade-up">
                Your Message
            </label>
            <textarea
                id="message"
                name="message"
                rows={4}
                placeholder="Enter your Message"
                data-aos="fade-up"
                required
            />
            <button type="submit" className="contactbutton" data-aos="fade-up" disabled={isSending}>
                {isSending ? 'SENDING...' : 'SUBMIT'}
            </button>
        </form>
    );
}
