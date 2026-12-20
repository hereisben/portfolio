"use client";

import React, { useEffect, useMemo, useState } from "react";
import SelectBtn from "../buttons/SelectBtn";
import TextInput from "../typo/TextInput";
import {
  CONTACT_INTERESTS,
  isContactName,
  isContactEmail,
  isContactMessage,
  isContactInterest,
} from "@/config/contact-validation";

export default function ContactContainer() {
  const [selected, setSelected] = useState<string>("Job Opportunity");
  const [name, setName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [message, setMessage] = useState<string>("");
  const [cooldownUntil, setCooldownUntil] = useState<number | null>(null);
  const [cooldownText, setCooldownText] = useState("");
  const isCoolingDown =
    typeof cooldownUntil === "number" && cooldownUntil > Date.now();

  const isValidName = isContactName(name);
  const isValidEmail = isContactEmail(email);
  const isValidMessage = isContactMessage(message);
  const errorClass = "text-sm text-red-400/80 absolute -bottom-7 right-0";
  const canSend = useMemo(() => {
    return (
      isContactInterest(selected) &&
      isValidName &&
      isValidEmail &&
      isValidMessage
    );
  }, [selected, isValidName, isValidEmail, isValidMessage]);

  const [isSending, setIsSending] = useState(false);
  const [sendStatus, setSendStatus] = useState<"idle" | "ok" | "error">("idle");
  const [sendError, setSendError] = useState<string>("");

  useEffect(() => {
    const raw = localStorage.getItem("contactCooldownUntil");
    if (!raw) return;

    const ts = Number(raw);
    if (!Number.isFinite(ts)) {
      localStorage.removeItem("contactCooldownUntil");
      return;
    }

    if (ts > Date.now()) {
      setCooldownUntil(ts);
    } else {
      localStorage.removeItem("contactCooldownUntil");
    }
  }, []);

  useEffect(() => {
    if (!cooldownUntil) return;

    const t = setInterval(() => {
      const leftMs = cooldownUntil - Date.now();
      if (leftMs <= 0) {
        setCooldownUntil(null);
        setCooldownText("");
        localStorage.removeItem("contactCooldownUntil");
        return;
      }
      const s = Math.ceil(leftMs / 1000);
      setCooldownText(`Too many messages. Try again in ${s}s.`);
    }, 1000);
    return () => {
      clearInterval(t);
    };
  }, [cooldownUntil]);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSending) return;
    if (!canSend) return;

    try {
      setIsSending(true);
      setSendStatus("idle");
      setSendError("");

      const payload = { name, email, message, interest: selected };

      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (res.status === 429) {
        const data = await res.json().catch(() => ({}));
        if (typeof data.reset === "number") {
          setCooldownUntil(data.reset);
          localStorage.setItem("contactCooldownUntil", String(data.reset));
        }

        setSendStatus("error");
        setSendError("");
        return;
      }

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data?.error || "Send failed");
      }

      setSendStatus("ok");
      setName("");
      setEmail("");
      setMessage("");
    } catch (err: unknown) {
      setSendStatus("error");

      const msg = err instanceof Error ? err.message : "Something went wrong";
      setSendError(msg);
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="bg-[#121212] p-8 md:p-10 rounded-3xl border border-white/5">
      <h3 className="text-xl font-bold mb-6 text-white">
        Reason for reaching out
      </h3>
      <div className="flex flex-wrap gap-3 mb-8">
        {CONTACT_INTERESTS.map((item) => (
          <div key={item} className="snap-start shrink-0">
            <SelectBtn
              key={item}
              label={item}
              onClick={() => setSelected(item)}
              isSelected={selected === item}
            />
          </div>
        ))}
      </div>
      <form
        onSubmit={onSubmit}
        noValidate
        action=""
        className="space-y-6"
        id="contact-form"
      >
        <input
          type="hidden"
          name="project-type"
          id="project-type"
          value={selected ? selected : ""}
        />
        <div className="relative">
          <TextInput
            type="text"
            placeHolder="Your Name"
            name="name"
            required={true}
            value={name}
            setState={setName}
            isSubmitting={isSending}
          />
          {!isValidName && name.length > 0 && (
            <p className={`${errorClass}`}>
              Please enter a valid name between 2 and 40 characters.
            </p>
          )}
        </div>
        <div className="relative">
          <TextInput
            type="email"
            placeHolder="Email"
            name="email"
            value={email}
            setState={setEmail}
            required={true}
            isSubmitting={isSending}
          />
          {!isValidEmail && email.length > 0 && (
            <p className={`${errorClass}`}>
              Please enter a valid email address.
            </p>
          )}
        </div>
        <div className="relative">
          <textarea
            name="message"
            id="message"
            rows={5}
            placeholder="Your Message"
            required
            aria-label="Your message"
            maxLength={500}
            className="w-full bg-transparent border-b border-white/20 py-4 text-white focus:border-primary focus:outline-none transition-colors placeholder:text-neutral-400"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            disabled={isSending}
          ></textarea>
          <p className="text-xs text-neutral-400 text-right absolute right-3 bottom-3">
            {message.trim().length} / 500
          </p>
        </div>
        {sendStatus === "ok" && (
          <p className="text-sm text-green-400/80">Sent. I will reply soon.</p>
        )}
        {sendStatus === "error" && (
          <p className="text-sm text-red-400/80">{sendError}</p>
        )}
        {cooldownText && (
          <p className="text-sm text-red-400/80">{cooldownText}</p>
        )}
      </form>
      <div className="flex justify-end pt-4 gap-3">
        <button
          disabled={!canSend || isSending || isCoolingDown}
          form="contact-form"
          type="submit"
          className="inline-flex h-11 items-center justify-center text-sm duration-200 active:scale-95 bg-primary disabled:opacity-20 shadow-lg shadow-blue-500/25 disabled:bg-white text-black px-8 py-3 rounded-xl font-bold transition-all not-disabled:cursor-pointer hover:shadow-cyan-500/40  hover:-translate-y-0.5"
        >
          {isCoolingDown
            ? "Please wait ..."
            : isSending
              ? "Sending"
              : "Send Message"}
        </button>
      </div>
    </div>
  );
}
