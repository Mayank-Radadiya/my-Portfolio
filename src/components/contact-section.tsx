"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Send, Loader2, ArrowUpRight, Check } from "lucide-react";
import emailjs from "@emailjs/browser";
import toast from "react-hot-toast";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { useSound } from "@/components/sound-provider";
import { useMinecraft } from "@/components/minecraft/minecraft-provider";
import { SectionTitle, BlurReveal } from "@/components/blueprint-frame";
import { PixelBook, PixelBee } from "@/components/minecraft/pixel-icons";
import { cn } from "@/lib/utils";

function MailRoute({ steps, sent }: { steps: number; sent: boolean }) {
  const reduced = useReducedMotion();
  return (
    <div aria-hidden="true" className="relative mx-1 h-14">
      <div className="absolute left-4 right-16 top-7 border-t-2 border-dashed border-[var(--line-strong)]">
        {[0, 1, 2, 3].map((step) => (
          <span
            key={step}
            style={{ left: `${step * 30}%` }}
            className={cn(
              "absolute -top-[5px] size-2 -translate-x-1/2 border border-[var(--line-strong)] bg-card",
              (step < steps || sent) && "border-emeraldmc-600 bg-emeraldmc-400",
            )}
          />
        ))}
        <motion.div
          initial={false}
          animate={{ left: sent ? "100%" : `${steps * 30}%` }}
          transition={{ duration: reduced ? 0 : 0.48, ease: "easeInOut" }}
          className="absolute -top-6 -ml-4"
        >
          <motion.div
            key={sent ? "sent" : steps}
            initial={false}
            animate={reduced ? {} : { y: [0, -7, 0], rotate: [0, -8, 0] }}
            transition={{ duration: 0.48 }}
          >
            <PixelBee className="h-6 w-[30px]" />
            {!sent && (
              <svg viewBox="0 0 12 8" className="mx-auto w-[18px]" shapeRendering="crispEdges">
                <path fill="#fff6df" stroke="#734434" d="M.5.5h11v7H.5z" />
                <path fill="none" stroke="#c26965" d="M1 1l5 4 5-4" />
              </svg>
            )}
          </motion.div>
        </motion.div>
      </div>
      <svg viewBox="0 0 24 28" className="absolute bottom-0 right-0 h-14 w-12" shapeRendering="crispEdges">
        <path fill="#593934" d="M10 14h5v13h-5z" />
        <path fill="#cd9158" d="M11 16h2v10h-2z" />
        <path fill="#513039" d="M1 8h2V6h2V5h14v1h2v2h2v10H1z" />
        <path fill="#db5366" d="M7 6h12v1h1v2h1v7H9V9H7z" />
        <path fill="#ff9b92" d="M8 6h10v2H8z" />
        <path fill="#342534" d="M3 9h1V8h3v1h1v7H3z" />
        <path fill="#9c364d" d="M10 14h11v2H10z" />
        <g className="motion-safe:transition-transform motion-safe:duration-300" style={{ transformOrigin: "15px 12px", transform: sent ? "rotate(0deg)" : "rotate(-90deg)" }}>
          <path fill="#513039" d="M14 1h2v12h-2z" />
          <path fill="#ffcb49" d="M16 1h6v4h-6z" />
        </g>
        <path fill="#53a958" d="M3 27v-3h2v2h3v-2h2v2h6v-3h2v2h3v2z" />
      </svg>
    </div>
  );
}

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

  const [sent, setSent] = useState(false);
  const steps = [form.name.trim(), form.email.trim(), form.message.trim()].filter(Boolean).length;

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setSent(false);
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
      setSent(true);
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
          eyebrow="Bee Mail"
          title="Get in Touch"
          icon={<PixelBook className="size-3.5" />}
        />
      </BlurReveal>

      <BlurReveal delay={0.05}>
        <div className="mc-panel">
          <div className="border-b-2 border-[var(--line)] bg-secondary/50 px-5 py-3 sm:px-6">
            <MailRoute steps={steps} sent={sent} />
          </div>
          <form onSubmit={handleSubmit} className="space-y-4 p-4 sm:p-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div className="space-y-1.5">
                <label
                  htmlFor="contact-name"
                  className="font-pixel text-sm font-bold"
                >
                  Your name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  readOnly={loading}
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
                  className="font-pixel text-sm font-bold"
                >
                  Email address
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  readOnly={loading}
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
                className="font-pixel text-sm font-bold"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                readOnly={loading}
                required
                rows={4}
                value={form.message}
                onChange={handleChange}
                placeholder="Tell me about your idea, role, or project..."
                className="mc-slot w-full px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:border-sakura-400 dark:focus:border-campfire-400 resize-y"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <button
                type="submit"
                disabled={loading || sent}
                onMouseEnter={() => play("tick")}
                className="group mc-btn mc-btn-emerald inline-flex items-center gap-2 px-4 py-2 font-silkscreen text-[10px] cursor-pointer disabled:cursor-default"
              >
                {loading ? (
                  <>
                    <Loader2 className="size-3.5 motion-safe:animate-spin" />
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    {sent ? <Check className="size-4" /> : (
                      <Send className="size-3.5 motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5" />
                    )}
                    <span>{sent ? "Sent!" : "Send message"}</span>
                  </>
                )}
              </button>

              <a
                href={`mailto:${PORTFOLIO_DATA.contact.email}`}
                className="inline-flex min-w-0 items-center gap-1 break-all font-mono text-xs text-muted-foreground hover:text-foreground transition-colors"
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
