"use client";

import { useState } from "react";
import emailjs from "@emailjs/browser";
import { cn } from "@/app/util";
import {
  EMAILJS_PUBLIC_KEY,
  EMAILJS_SERVICE_ID,
  EMAILJS_TEMPLATE_ID,
} from "@/constant";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [errors, setErrors] = useState<any>({});
  const [sending, setSending] = useState(false);
  const [success, setSuccess] = useState(false);

  function validate() {
    const newErrors: any = {};

    if (!form.name.trim()) newErrors.name = "Name is required";

    if (!form.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(form.email)) {
      newErrors.email = "Invalid email";
    }

    if (!form.message.trim()) newErrors.message = "Message cannot be empty";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSuccess(false);

    if (!validate()) return;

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
    } catch (err) {
      alert("Failed to send message");
    } finally {
      setSending(false);
    }
  }

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  return (
    <div className="nes-container is-rounded bg-slate-50 font-title ">
      <h2 className="text-xl sm:text-3xl text-center font-title title-yellow">
        Contact Me
      </h2>

      <form onSubmit={handleSubmit} className="space-y-3 mt-4">
        <p className="text-center text-xs md:text-base">
          "I'm always open to new quests, collaborations, and side missions!"
        </p>
        <div>
          <label>Name</label>
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            className={cn("nes-input mt-1", errors.name && "is-error")}
          />
          {errors.name && (
            <p className="text-red-500 text-xs mt-0.5">{errors.name}</p>
          )}
        </div>

        <div>
          <label>Email</label>
          <input
            name="email"
            value={form.email}
            onChange={handleChange}
            className={cn("nes-input mt-1", errors.email && "is-error")}
          />
          {errors.email && (
            <p className="text-red-500 text-xs mt-0.5">{errors.email}</p>
          )}
        </div>

        <div>
          <label>Message</label>
          <textarea
            name="message"
            value={form.message}
            onChange={handleChange}
            className={cn(
              "nes-textarea text-xs mt-1",
              errors.message && "is-error",
            )}
          />
          {errors.message && (
            <p className="text-red-500 text-xs mt-0.5">{errors.message}</p>
          )}
        </div>

        <div className="flex flex-col md:flex-row md:items-center gap-2">
          <button disabled={sending} className="nes-btn is-success">
            {sending ? "Sending..." : "Send Message"}
          </button>

          {success && (
            <p className="text-green-600 text-sm md:text-base">Message sent!</p>
          )}
        </div>
      </form>
    </div>
  );
}
