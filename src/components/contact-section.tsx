"use client";

import React, { useState } from "react";
import {
  Send,
  User,
  Mail,
  MessageSquare,
  Loader2,
  ArrowUpRight,
} from "lucide-react";
import emailjs from "@emailjs/browser";
import toast from "react-hot-toast";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { cn } from "@/lib/utils";

export interface ContactSectionProps {
  className?: string;
  id?: string;
}

export function ContactSection({
  className,
  id = "contact",
}: ContactSectionProps) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (loading) return;

    const trimmedName = form.name.trim();
    const trimmedEmail = form.email.trim();
    const trimmedMessage = form.message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      toast.error("Please fill out all fields.");
      return;
    }

    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

    // Trigger mailto fallback helper
    const triggerMailtoFallback = () => {
      const subject = encodeURIComponent(
        `Portfolio Message from ${trimmedName}`
      );
      const body = encodeURIComponent(
        `Name: ${trimmedName}\nEmail: ${trimmedEmail}\n\nMessage:\n${trimmedMessage}`
      );
      window.location.href = `mailto:${PORTFOLIO_DATA.contact.email}?subject=${subject}&body=${body}`;
    };

    if (!serviceId || !templateId || !publicKey) {
      triggerMailtoFallback();
      toast.success("Opening your email client to send message...");
      setForm({ name: "", email: "", message: "" });
      return;
    }

    setLoading(true);

    try {
      await toast.promise(
        emailjs.send(
          serviceId,
          templateId,
          {
            from_name: trimmedName,
            to_name: PORTFOLIO_DATA.identity.name,
            from_email: trimmedEmail,
            to_email: PORTFOLIO_DATA.contact.email,
            message: `From: ${trimmedName} (${trimmedEmail})\n\nMessage:\n${trimmedMessage}`,
          },
          publicKey
        ),
        {
          loading: "Sending message...",
          success: "Message sent! I'll get back to you soon.",
          error: "Could not send directly. Opening email client...",
        }
      );

      setForm({ name: "", email: "", message: "" });
    } catch (error) {
      console.error("EmailJS sending error:", error);
      triggerMailtoFallback();
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id={id} className={cn("space-y-6", className)}>
      {/* Header */}
      <div>
        <p className="text-sm text-neutral-500 mb-1">Connect</p>
        <h2 className="text-3xl font-bold text-neutral-900 dark:text-white">
          Get in Touch
        </h2>
      </div>

      {/* Bento Card Form Container */}
      <div className="rounded-2xl border bg-white/40 dark:bg-neutral-900/40 border-neutral-200 dark:border-neutral-800 p-6 sm:p-8 backdrop-blur-md">
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label
                htmlFor="contact-name"
                className="text-xs font-medium text-neutral-700 dark:text-neutral-300 flex items-center gap-1.5"
              >
                <User className="w-3.5 h-3.5 text-neutral-500" />
                Name
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                required
                value={form.name}
                onChange={handleChange}
                placeholder="Your name"
                className="w-full px-4 py-2.5 rounded-xl text-sm bg-neutral-100/70 dark:bg-neutral-950/50 border border-neutral-200 dark:border-neutral-800 text-neutral-900 dark:text-white placeholder:text-neutral-400 dark:placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-neutral-400 dark:focus:ring-neutral-600 focus:border-transparent transition-all"
              />
            </div>

            <div className="space-y-2">
              <label
                htmlFor="contact-email"
                className="text-xs font-medium text-neutral-700 dark:text-neutral-300 flex items-center gap-1.5"
              >
                <Mail className="w-3.5 h-3.5 text-neutral-500" />
                Email
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                required
                value={form.email}
                onChange={handleChange}
                placeholder="your.email@example.com"
                className="w-full px-4 py-2.5 rounded-xl text-sm bg-neutral-100/70 dark:bg-neutral-950/50 border border-neutral-200 dark:border-neutral-800 text-neutral-900 dark:text-white placeholder:text-neutral-400 dark:placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-neutral-400 dark:focus:ring-neutral-600 focus:border-transparent transition-all"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label
              htmlFor="contact-message"
              className="text-xs font-medium text-neutral-700 dark:text-neutral-300 flex items-center gap-1.5"
            >
              <MessageSquare className="w-3.5 h-3.5 text-neutral-500" />
              Message
            </label>
            <textarea
              id="contact-message"
              name="message"
              required
              rows={4}
              value={form.message}
              onChange={handleChange}
              placeholder="What would you like to build or discuss?"
              className="w-full px-4 py-2.5 rounded-xl text-sm bg-neutral-100/70 dark:bg-neutral-950/50 border border-neutral-200 dark:border-neutral-800 text-neutral-900 dark:text-white placeholder:text-neutral-400 dark:placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-neutral-400 dark:focus:ring-neutral-600 focus:border-transparent transition-all resize-none"
            />
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
            <button
              type="submit"
              disabled={loading}
              className={cn(
                "inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 cursor-pointer",
                "bg-neutral-900 text-white hover:bg-neutral-800 dark:bg-white dark:text-neutral-900 dark:hover:bg-neutral-100",
                "shadow-xs hover:scale-[1.02] active:scale-[0.98]",
                "disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
              )}
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Sending...</span>
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  <span>Send Message</span>
                </>
              )}
            </button>

            <a
              href={`mailto:${PORTFOLIO_DATA.contact.email}`}
              className="inline-flex items-center gap-1.5 text-xs text-neutral-500 hover:text-neutral-900 dark:hover:text-white transition-colors group"
            >
              <span>Or email directly at {PORTFOLIO_DATA.contact.email}</span>
              <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
          </div>
        </form>
      </div>
    </section>
  );
}

export default ContactSection;
