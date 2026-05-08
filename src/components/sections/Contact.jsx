import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  Github,
  Linkedin,
  Send,
  Loader2,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import emailjs from "@emailjs/browser";
import { personal } from "../../data/personal";
import { SectionHeading } from "../ui/SectionHeading";
import { GradientButton } from "../ui/GradientButton";

const EMAILJS = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID,
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
};

export function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("idle"); // idle | sending | success | error

  const update = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  useEffect(() => {
    if (status !== "success" && status !== "error") return undefined;
    const t = setTimeout(() => setStatus("idle"), 4000);
    return () => clearTimeout(t);
  }, [status]);

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;

    // Fallback: if EmailJS isn't configured, open mailto:
    if (!EMAILJS.serviceId || !EMAILJS.templateId || !EMAILJS.publicKey) {
      const subject = encodeURIComponent(`Portfolio inquiry from ${form.name}`);
      const body = encodeURIComponent(
        `${form.message}\n\n— ${form.name} (${form.email})`,
      );
      window.location.href = `mailto:${personal.email}?subject=${subject}&body=${body}`;
      setStatus("success");
      return;
    }

    setStatus("sending");
    try {
      await emailjs.send(
        EMAILJS.serviceId,
        EMAILJS.templateId,
        {
          from_name: form.name,
          from_email: form.email,
          message: form.message,
          to_email: personal.email,
        },
        { publicKey: EMAILJS.publicKey },
      );
      setStatus("success");
      setForm({ name: "", email: "", message: "" });
    } catch (err) {
      console.error(err);
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="section-spacing relative">
      <div className="container-page">
        <SectionHeading
          eyebrow="Contact"
          title="Let's build scalable"
          accent="systems together."
          description="Open to senior full-stack roles, technical leadership positions, and high-impact consulting engagements."
        />

        <div className="relative mx-auto max-w-5xl">
          <div className="absolute -inset-6 rounded-3xl bg-grad-primary opacity-15 blur-3xl" />

          <div className="relative overflow-hidden rounded-3xl glass-strong bg-grad-card p-6 sm:p-10">
            <div className="grid gap-10 md:grid-cols-[1fr_1.2fr]">
              {/* Left: contact info */}
              <div className="flex flex-col gap-6">
                <h3 className="font-display text-2xl font-semibold leading-tight">
                  Reach out directly
                </h3>
                <p className="text-sm leading-relaxed text-text-muted">
                  The fastest way is email. I respond to all inbound from
                  recruiters, founders, and engineering leaders within a couple
                  of business days.
                </p>

                <ContactRow
                  Icon={Mail}
                  label="Email"
                  value={personal.email}
                  href={personal.socials.email}
                />
                <ContactRow
                  Icon={Linkedin}
                  label="LinkedIn"
                  value="/in/shubham-kumar-prajapati"
                  href={personal.socials.linkedin}
                />
                <ContactRow
                  Icon={Github}
                  label="GitHub"
                  value="@skp544"
                  href={personal.socials.github}
                />
              </div>

              {/* Right: form */}
              <form onSubmit={onSubmit} className="flex flex-col gap-4">
                <Field
                  label="Name"
                  type="text"
                  value={form.name}
                  onChange={update("name")}
                />
                <Field
                  label="Email"
                  type="email"
                  value={form.email}
                  onChange={update("email")}
                />
                <div className="flex flex-col gap-1.5">
                  <label className="font-mono text-[10px] uppercase tracking-widest text-text-muted">
                    Message
                  </label>
                  <textarea
                    required
                    rows={5}
                    value={form.message}
                    onChange={update("message")}
                    placeholder="Tell me about your team, the role, and what you're building."
                    className="rounded-xl border border-border-subtle bg-white/[0.03] px-4 py-3 text-sm text-text-primary outline-none transition-all placeholder:text-text-dim focus:border-accent-violet/60 focus:bg-white/[0.05]"
                  />
                </div>

                <div className="mt-2 flex items-center justify-between gap-3">
                  <StatusLine status={status} />
                  <GradientButton
                    as="button"
                    type="submit"
                    variant="primary"
                    icon={status === "sending" ? Loader2 : Send}
                    disabled={status === "sending"}
                  >
                    {status === "sending" ? "Sending…" : "Send Message"}
                  </GradientButton>
                </div>
              </form>
            </div>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            className="mt-8 text-center font-display text-xl text-gradient sm:text-2xl"
          >
            Let's build scalable systems together.
          </motion.p>
        </div>
      </div>
    </section>
  );
}

function Field({ label, type, value, onChange }) {
  const id = `contact-${label.toLowerCase()}`;
  return (
    <div className="flex flex-col gap-1.5">
      <label
        htmlFor={id}
        className="font-mono text-[10px] uppercase tracking-widest text-text-muted"
      >
        {label}
      </label>
      <input
        id={id}
        required
        type={type}
        value={value}
        onChange={onChange}
        placeholder={label}
        className="rounded-xl border border-border-subtle bg-white/[0.03] px-4 py-3 text-sm text-text-primary outline-none transition-all placeholder:text-text-dim focus:border-accent-violet/60 focus:bg-white/[0.05]"
      />
    </div>
  );
}

function ContactRow({ Icon, label, value, href }) {
  return (
    <a
      href={href}
      target={href?.startsWith("http") ? "_blank" : undefined}
      rel="noreferrer"
      className="group flex items-center gap-4 rounded-xl border border-border-subtle bg-white/[0.03] p-4 transition-all hover:border-accent-violet/40 hover:bg-white/[0.06]"
      data-cursor="hover"
    >
      <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-grad-primary text-white">
        <Icon size={16} />
      </span>
      <div className="flex flex-col">
        <span className="font-mono text-[10px] uppercase tracking-widest text-text-muted">
          {label}
        </span>
        <span className="text-sm text-text-primary group-hover:text-gradient">
          {value}
        </span>
      </div>
    </a>
  );
}

function StatusLine({ status }) {
  if (status === "success")
    return (
      <span className="inline-flex items-center gap-1.5 text-xs text-accent-emerald">
        <CheckCircle2 size={14} /> Message sent
      </span>
    );
  if (status === "error")
    return (
      <span className="inline-flex items-center gap-1.5 text-xs text-red-400">
        <AlertCircle size={14} /> Couldn't send — try email directly
      </span>
    );
  return <span className="text-[11px] text-text-muted">Reply within ~48h</span>;
}
