"use client";

import { FormEvent, useState } from "react";
import { Send } from "lucide-react";
import { services } from "@/data/site";

const initial = { fullName: "", email: "", phone: "", businessName: "", service: "", message: "" };

export function ContactForm() {
  const [form, setForm] = useState(initial);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState("");
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const update = (name: string, value: string) => {
    setForm(current => ({ ...current, [name]: value }));
    setErrors(current => ({ ...current, [name]: "", form: "" }));
    setStatus("");
    setSuccess(false);
  };

  async function submit(event: FormEvent) {
    event.preventDefault();
    const next: Record<string, string> = {};
    if (!form.fullName.trim()) next.fullName = "Please enter your name.";
    if (!/^\S+@\S+\.\S+$/.test(form.email)) next.email = "Please enter a valid email.";
    if (!form.service) next.service = "Please choose a service.";
    if (form.message.trim().length < 10) next.message = "Please share a little more detail.";
    setErrors(next);
    if (Object.keys(next).length) return;

    setLoading(true);
    setStatus("");
    setSuccess(false);
    try {
      const response = await fetch("https://formsubmit.co/ajax/growwithsashi@gmail.com", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: form.fullName,
          email: form.email,
          phone: form.phone || "Not provided",
          business: form.businessName || "Not provided",
          service: form.service,
          message: form.message,
          _subject: `New consultation enquiry: ${form.service}`,
          _template: "table",
          _captcha: "false",
        }),
      });
      const result = await response.json();
      if (!response.ok) {
        setErrors({ form: result.message || "The message could not be sent." });
        setStatus(result.message || "The message could not be sent. Please try again.");
        return;
      }
      setSuccess(true);
      setStatus("Thank you. Your message has been submitted directly to Sashi.");
      setForm(initial);
    } catch {
      setStatus("The message could not be sent. Please try again or call Sashi directly.");
    } finally {
      setLoading(false);
    }
  }

  const field = "mt-2 min-h-12 w-full rounded-xl border border-white/10 bg-white/[.045] px-4 py-3 text-sm text-white outline-none transition placeholder:text-white/25 focus:border-indigo-400/60 focus:ring-2 focus:ring-indigo-400/10";

  return <form onSubmit={submit} className="glass rounded-3xl p-5 sm:p-8" noValidate>
    <div className="grid gap-5 sm:grid-cols-2">
      <Label name="fullName" label="Full Name" error={errors.fullName}><input className={field} id="fullName" value={form.fullName} onChange={e => update("fullName", e.target.value)} placeholder="Your full name" maxLength={80} /></Label>
      <Label name="email" label="Email Address" error={errors.email}><input className={field} id="email" type="email" value={form.email} onChange={e => update("email", e.target.value)} placeholder="you@business.com" maxLength={120} /></Label>
      <Label name="phone" label="Phone Number"><input className={field} id="phone" type="tel" value={form.phone} onChange={e => update("phone", e.target.value)} placeholder="Your phone number" maxLength={30} /></Label>
      <Label name="businessName" label="Business Name"><input className={field} id="businessName" value={form.businessName} onChange={e => update("businessName", e.target.value)} placeholder="Your business" maxLength={100} /></Label>
      <div className="sm:col-span-2"><Label name="service" label="Service Interested In" error={errors.service}><select className={field} id="service" value={form.service} onChange={e => update("service", e.target.value)}><option value="" className="bg-[#10101c]">Select a service</option>{services.map(service => <option className="bg-[#10101c]" key={service.slug}>{service.title}</option>)}</select></Label></div>
      <div className="sm:col-span-2"><Label name="message" label="Message" error={errors.message}><textarea className={`${field} min-h-36 resize-y`} id="message" value={form.message} onChange={e => update("message", e.target.value)} placeholder="Tell me about your goals and current marketing challenges..." maxLength={2000} /></Label></div>
    </div>
    <button disabled={loading} className="mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-indigo-500 px-6 text-sm font-bold shadow-[0_12px_45px_rgba(99,102,241,.25)] transition hover:-translate-y-0.5 hover:bg-indigo-400 disabled:cursor-not-allowed disabled:opacity-60">{loading ? "Sending..." : "Send Message"}<Send size={16} /></button>
    <p className={`mt-4 min-h-6 text-center text-sm ${success ? "text-emerald-300" : "text-rose-300"}`} aria-live="polite">{status}</p>
  </form>;
}

function Label({ name, label, error, children }: { name: string; label: string; error?: string; children: React.ReactNode }) {
  return <div><label htmlFor={name} className="text-sm font-semibold text-[#dfe1ea]">{label}{["fullName", "email", "service", "message"].includes(name) && <span className="text-cyan-400"> *</span>}</label>{children}{error && <p className="mt-2 text-xs text-rose-300">{error}</p>}</div>;
}
