"use client";

import React, { useState } from "react";
import { Send, Loader2, ArrowUpRight } from "lucide-react";
import emailjs from "@emailjs/browser";
import toast from "react-hot-toast";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { useSound } from "@/components/sound-provider";
import { useMinecraft } from "@/components/minecraft/minecraft-provider";
import { SectionTitle, BlurReveal } from "@/components/blueprint-frame";
import { PixelCampfire } from "@/components/minecraft/pixel-icons";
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
  const { addXp } = useMinecraft();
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

    const rect = e.currentTarget.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;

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
      addXp(5, cx, cy, "xp");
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
          success: "Message sent! +5 XP",
          error: "Could not send directly. Opening email client...",
        },
      );
      play("success");
      addXp(5, cx, cy, "xp");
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
        <SectionTitle
          eyebrow="Book & Quill"
          title="Get in Touch"
          icon={<PixelCampfire className="size-3.5" />}
        />
      </BlurReveal>

      <BlurReveal delay={0.05}>
        <div className="mc-panel p-5 sm:p-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div className="space-y-1.5">
                <label
                  htmlFor="contact-name"
                  className="font-silkscreen text-[9.5px] uppercase text-muted-foreground"
                >
                  Player Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  className="mc-slot w-full px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:border-sakura-400 dark:focus:border-campfire-400"
                />
              </div>
              <div className="space-y-1.5">
                <label
                  htmlFor="contact-email"
                  className="font-silkscreen text-[9.5px] uppercase text-muted-foreground"
                >
                  Email Address
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className="mc-slot w-full px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:border-sakura-400 dark:focus:border-campfire-400"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="contact-message"
                className="font-silkscreen text-[9.5px] uppercase text-muted-foreground"
              >
                Message Sign
              </label>
              <textarea
                id="contact-message"
                name="message"
                required
                rows={3}
                value={form.message}
                onChange={handleChange}
                placeholder="Tell me about your idea, role, or project..."
                className="mc-slot w-full px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:border-sakura-400 dark:focus:border-campfire-400 resize-none"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <button
                type="submit"
                disabled={loading}
                onMouseEnter={() => play("tick")}
                className="mc-btn mc-btn-emerald inline-flex items-center gap-2 px-4 py-2 font-silkscreen text-[10px] cursor-pointer disabled:opacity-50"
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
                className="inline-flex items-center gap-1 font-mono text-xs text-muted-foreground hover:text-foreground transition-colors"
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
