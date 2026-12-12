"use client";

import { useState } from "react";
import emailjs from "@emailjs/browser";
import { cn } from "@/app/util";
import {
  EMAILJS_PUBLIC_KEY,
  EMAILJS_SERVICE_ID,
  EMAILJS_TEMPLATE_ID,
} from "@/constant";

type ContactForm = {
  name: string;
  email: string;
  message: string;
};

type ContactErrors = Partial<Record<keyof ContactForm, string>>;

export default function Contact() {
  const [form, setForm] = useState<ContactForm>({
    name: "",
    email: "",
    message: "",
  });
  const [errors, setErrors] = useState<ContactErrors>({});
  const [sending, setSending] = useState(false);
  const [success, setSuccess] = useState(false);
  const [submitError, setSubmitError] = useState("");

  function validate(): ContactErrors {
    const newErrors: ContactErrors = {};

    if (!form.name.trim()) newErrors.name = "Name is required";

    if (!form.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(form.email)) {
      newErrors.email = "Invalid email";
    }

    if (!form.message.trim()) newErrors.message = "Message cannot be empty";

    setErrors(newErrors);
    return newErrors;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSuccess(false);
    setSubmitError("");

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) return;

    if (!EMAILJS_PUBLIC_KEY || !EMAILJS_SERVICE_ID || !EMAILJS_TEMPLATE_ID) {
      setSubmitError("The message system is offline.");
      return;
    }

    setSending(true);

    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          name: form.name,
          email: form.email,
          message: form.message,
        },
        EMAILJS_PUBLIC_KEY,
      );

      setSuccess(true);
      setForm({ name: "", email: "", message: "" });
    } catch {
      setSubmitError("The message could not be sent.");
    } finally {
      setSending(false);
    }
  }

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) {
    const field = e.target.name as keyof ContactForm;
    setForm((current) => ({ ...current, [field]: e.target.value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  }

  return (
    <div className="contact-panel">
      <h2 className="section-title title-yellow" id="contact-title">
        Contact Me
      </h2>
      <p className="contact-intro">
        I&apos;m always open to new quests, collaborations, and side missions!
      </p>

      <form
        onSubmit={handleSubmit}
        className="contact-form"
        aria-labelledby="contact-title"
        noValidate
      >
        <div className="form-field">
          <label htmlFor="name">Name</label>
          <input
            id="name"
            name="name"
            value={form.name}
            onChange={handleChange}
            autoComplete="name"
            required
            className={cn("nes-input", errors.name && "is-error")}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "name-error" : undefined}
          />
          {errors.name && (
            <p className="form-field__error" id="name-error">
              {errors.name}
            </p>
          )}
        </div>

        <div className="form-field">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            autoComplete="email"
            required
            className={cn("nes-input", errors.email && "is-error")}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
          />
          {errors.email && (
            <p className="form-field__error" id="email-error">
              {errors.email}
            </p>
          )}
        </div>

        <div className="form-field">
          <label htmlFor="message">Message</label>
          <textarea
            id="message"
            name="message"
            value={form.message}
            onChange={handleChange}
            rows={4}
            required
            className={cn("nes-textarea", errors.message && "is-error")}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? "message-error" : undefined}
          />
          {errors.message && (
            <p className="form-field__error" id="message-error">
              {errors.message}
            </p>
          )}
        </div>

        <div className="contact-actions">
          <button
            type="submit"
            disabled={sending}
            className="nes-btn is-success"
          >
            {sending ? "Sending..." : "Send Message"}
          </button>

          {success && (
            <p className="form-feedback form-feedback--success" role="status">
              Transmission received. Thank you!
            </p>
          )}
          {submitError && (
            <p className="form-feedback form-feedback--error" role="alert">
              {submitError}{" "}
              <a href="mailto:yqisthi2002@gmail.com">Email me directly</a>.
            </p>
          )}
        </div>
      </form>
    </div>
  );
}
