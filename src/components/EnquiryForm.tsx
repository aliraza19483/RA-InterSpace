"use client";

import { useRef, useState } from "react";

const WHATSAPP = "918374897487";
const PROPERTY_OPTIONS = ["2 BHK", "3 BHK", "Villa", "Other"];
const BUDGET_OPTIONS = ["Under ₹5 lakh", "₹5–10 lakh", "₹10–20 lakh", "₹20 lakh+"];
const TIMELINE_OPTIONS = ["Immediately", "1–3 months", "3+ months"];

interface EnquiryFormProps {
  title?: string;
  subtitle?: string;
  defaultArea?: string;
}

export default function EnquiryForm({
  title = "Design your home",
  subtitle = "Tell us about your home and we'll call you back.",
  defaultArea = "",
}: EnquiryFormProps) {
  const formRef = useRef<HTMLFormElement>(null);
  const [step, setStep] = useState(0);
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(false);
  const [leadId, setLeadId] = useState("");
  const [error, setError] = useState("");

  const [property, setProperty] = useState("");
  const [area, setArea] = useState(defaultArea);
  const [budget, setBudget] = useState("");
  const [timeline, setTimeline] = useState("");
  const [message, setMessage] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [website, setWebsite] = useState(""); // honeypot

  const waHref = (() => {
    let text = "Hello RA Interspace, I would like to talk about interior design.";
    if (name.trim()) text += ` Name: ${name.trim()}.`;
    if (property) text += ` Property: ${property}.`;
    if (area.trim()) text += ` Area: ${area.trim()}.`;
    if (budget) text += ` Budget: ${budget}.`;
    if (timeline) text += ` Timeline: ${timeline}.`;
    return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;
  })();

  const triggerShake = (selector: string) => {
    const el = formRef.current?.querySelector(selector);
    if (!el) return;
    el.classList.remove("ra-shake");
    void (el as HTMLElement).offsetWidth;
    el.classList.add("ra-shake");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (step === 0) {
      if (!property) {
        setError("Please select your property type.");
        triggerShake(".ra-fieldset-property");
        return;
      }
      setStep(1);
      return;
    }

    if (step === 1) {
      setStep(2);
      return;
    }

    // Step 2 validation
    if (!name.trim()) {
      setError("Please enter your name.");
      triggerShake(".ra-field-name");
      return;
    }
    const phoneDigits = phone.replace(/\D/g, "");
    if (phoneDigits.length < 10 || phoneDigits.length > 13) {
      setError("Please enter a valid 10-digit phone number.");
      triggerShake(".ra-field-phone");
      return;
    }
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Please enter a valid email address.");
      triggerShake(".ra-field-email");
      return;
    }

    setSending(true);
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          phone: phone.trim(),
          email: email.trim(),
          city: area.trim() || "Hyderabad",
          propertyType: property,
          budget,
          timeline,
          message: message.trim(),
          source: "contact-page",
          website,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setError(data.error || "Your request wasn't sent. Please try again.");
        setSending(false);
        return;
      }
      setLeadId(data.leadId || "");
      setDone(true);
    } catch {
      setError("Your request wasn't sent. Please try again.");
      setSending(false);
    }
  };

  const progressPct = ((step + 1) / 3) * 100;

  return (
    <div className="ra-wrap">
      <h2>{title}</h2>
      <p className="ra-sub">{subtitle}</p>

      <form ref={formRef} id="ra-form" onSubmit={handleSubmit} noValidate>
        {/* Honeypot spam trap */}
        <input
          name="company"
          type="text"
          hidden
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />

        <div className="ra-bar">
          <b style={{ width: `${progressPct}%` }} />
        </div>
        <div className="ra-count" aria-live="polite">
          Step {step + 1} of 3
        </div>

        {/* Step 1: Property & Area */}
        {step === 0 && (
          <div className="ra-step" key="step-0">
            <fieldset className="ra-fieldset-property">
              <legend>Property type</legend>
              <div className="ra-chips">
                {PROPERTY_OPTIONS.map((opt) => (
                  <label key={opt}>
                    <input
                      type="radio"
                      name="property"
                      value={opt}
                      checked={property === opt}
                      onChange={() => {
                        setProperty(opt);
                        setError("");
                      }}
                    />
                    <span>{opt}</span>
                  </label>
                ))}
              </div>
            </fieldset>

            <div className="ra-field">
              <input
                id="ra-area"
                name="area"
                placeholder=" "
                value={area}
                onChange={(e) => setArea(e.target.value)}
              />
              <label htmlFor="ra-area">Area (e.g. Kondapur), optional</label>
              <i />
            </div>
          </div>
        )}

        {/* Step 2: Budget, Timeline & Space Notes */}
        {step === 1 && (
          <div className="ra-step" key="step-1">
            <fieldset>
              <legend>Budget (optional)</legend>
              <div className="ra-chips">
                {BUDGET_OPTIONS.map((opt) => (
                  <label key={opt}>
                    <input
                      type="radio"
                      name="budget"
                      value={opt}
                      checked={budget === opt}
                      onChange={() => setBudget(opt)}
                    />
                    <span>{opt}</span>
                  </label>
                ))}
              </div>
            </fieldset>

            <fieldset>
              <legend>When do you want to start? (optional)</legend>
              <div className="ra-chips">
                {TIMELINE_OPTIONS.map((opt) => (
                  <label key={opt}>
                    <input
                      type="radio"
                      name="timeline"
                      value={opt}
                      checked={timeline === opt}
                      onChange={() => setTimeline(opt)}
                    />
                    <span>{opt}</span>
                  </label>
                ))}
              </div>
            </fieldset>

            <div className="ra-field">
              <textarea
                id="ra-msg"
                name="message"
                rows={2}
                placeholder=" "
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
              <label htmlFor="ra-msg">Tell us about your space</label>
              <i />
            </div>
          </div>
        )}

        {/* Step 3: Contact Details */}
        {step === 2 && (
          <div className="ra-step" key="step-2">
            <div className="ra-field ra-field-name">
              <input
                id="ra-name"
                name="name"
                placeholder=" "
                autoComplete="name"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  setError("");
                }}
              />
              <label htmlFor="ra-name">Your name</label>
              <i />
            </div>

            <div className="ra-field ra-field-phone">
              <input
                id="ra-phone"
                name="phone"
                type="tel"
                placeholder=" "
                autoComplete="tel"
                value={phone}
                onChange={(e) => {
                  setPhone(e.target.value);
                  setError("");
                }}
              />
              <label htmlFor="ra-phone">Phone number</label>
              <i />
            </div>

            <div className="ra-field ra-field-email">
              <input
                id="ra-email"
                name="email"
                type="email"
                placeholder=" "
                autoComplete="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setError("");
                }}
              />
              <label htmlFor="ra-email">Email (optional)</label>
              <i />
            </div>
          </div>
        )}

        <button type="submit" className="ra-btn" disabled={sending}>
          {sending
            ? "Sending…"
            : step === 2
              ? "Request a call back"
              : "Next"}
        </button>

        {step > 0 && (
          <button
            type="button"
            className="ra-back"
            onClick={() => {
              setStep(step - 1);
              setError("");
            }}
          >
            Back
          </button>
        )}

        <a className="ra-wa" href={waHref} target="_blank" rel="noopener noreferrer">
          Chat on WhatsApp
        </a>

        <div className="ra-error" role="alert">
          {error}
        </div>
      </form>

      {/* Circular Reveal Thank You Overlay */}
      <div className={`ra-done ${done ? "show" : ""}`} role="status">
        <svg viewBox="0 0 64 64">
          <path d="M8 30 32 10l24 20M14 27v27h36V27M23 40l7 7 13-14" />
        </svg>
        <h2 style={{ marginTop: "20px" }}>Thank you!</h2>
        <p className="ra-sub">
          We have received your request.{leadId ? ` Ref: ${leadId}` : ""}
        </p>
        <a className="ra-wa" href={waHref} target="_blank" rel="noopener noreferrer">
          Chat on WhatsApp
        </a>
      </div>
    </div>
  );
}
