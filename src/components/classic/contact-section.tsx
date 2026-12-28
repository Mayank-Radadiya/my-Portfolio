"use client";

import React, { useState } from "react";
import { Send, Loader2, ArrowUpRight } from "lucide-react";
import emailjs from "@emailjs/browser";
import toast from "react-hot-toast";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { useSound } from "@/components/sound-provider";
import { SectionTitle, BlurReveal } from "@/components/classic/blueprint-frame";
import { cn } from "@/lib/utils";

export interface ContactSectionProps {
  className?: string;
  id?: string;
}

export function ContactSection({
  className,
  id = "contact",
}: ContactSectionProps) {
  const { play } = useSound();
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [loading, setLoading] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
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

    const triggerMailto = () => {
      const subject = encodeURIComponent(`Portfolio Message from ${trimmedName}`);
      const body = encodeURIComponent(
        `Name: ${trimmedName}\nEmail: ${trimmedEmail}\n\nMessage:\n${trimmedMessage}`,
      );
      window.location.href = `mailto:${PORTFOLIO_DATA.contact.email}?subject=${subject}&body=${body}`;
    };

    if (!serviceId || !templateId || !publicKey) {
      play("success");
      triggerMailto();
      toast.success("Opening your email client...");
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
          publicKey,
        ),
        {
          loading: "Sending message...",
          success: "Message sent! I'll reply soon.",
          error: "Could not send directly. Opening email client...",
        },
      );
      play("success");
      setForm({ name: "", email: "", message: "" });
    } catch {
      triggerMailto();
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id={id} className={cn("space-y-5", className)}>
      <BlurReveal>
        <SectionTitle eyebrow="Say Hello" title="Get in Touch" />
      </BlurReveal>

      <BlurReveal delay={0.05}>
        <div className="rounded-2xl border border-border bg-card p-5 sm:p-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div className="space-y-1.5">
                <label
                  htmlFor="contact-name"
                  className="text-xs font-medium text-muted-foreground"
                >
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
                  className="w-full rounded-xl border border-border bg-secondary/40 px-3.5 py-2 text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:border-foreground/40 transition-colors"
                />
              </div>
              <div className="space-y-1.5">
                <label
                  htmlFor="contact-email"
                  className="text-xs font-medium text-muted-foreground"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-border bg-secondary/40 px-3.5 py-2 text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:border-foreground/40 transition-colors"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="contact-message"
                className="text-xs font-medium text-muted-foreground"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                required
                rows={3}
                value={form.message}
                onChange={handleChange}
                placeholder="Tell me about your idea, role, or project..."
                className="w-full rounded-xl border border-border bg-secondary/40 px-3.5 py-2 text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:border-foreground/40 transition-colors resize-none"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <button
                type="submit"
                disabled={loading}
                onMouseEnter={() => play("tick")}
                className="inline-flex items-center gap-1.5 rounded-lg bg-foreground px-4 py-2 text-[13px] font-medium text-background transition-all hover:opacity-90 tactile-btn cursor-pointer disabled:opacity-50"
              >
                {loading ? (
                  <>
                    <Loader2 className="size-3.5 animate-spin" />
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <Send className="size-3.5" />
                    <span>Send Message</span>
                  </>
                )}
              </button>

              <a
                href={`mailto:${PORTFOLIO_DATA.contact.email}`}
                className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors"
              >
                <span>{PORTFOLIO_DATA.contact.email}</span>
                <ArrowUpRight className="size-3" />
              </a>
            </div>
          </form>
        </div>
      </BlurReveal>
    </section>
  );
}

export default ContactSection;
