"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";

import { emailHref, waHref } from "@/content/site";
import styles from "./KzProductLeadModal.module.css";

export function KzProductEnquiry({ productName, className }: { productName: string; className: string }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button type="button" className={className} aria-label={`Enquire about ${productName}`} onClick={() => setOpen(true)}>
        Enquire <span aria-hidden="true">→</span>
      </button>
      {open && <KzProductLeadModal productName={productName} onClose={() => setOpen(false)} />}
    </>
  );
}

export function KzProductLeadModal({
  productName,
  onClose,
}: {
  productName: string;
  onClose: () => void;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const previousFocus = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    dialog.showModal();
    document.body.style.overflow = "hidden";

    return () => {
      dialog.close();
      document.body.style.overflow = previousOverflow;
      if (previousFocus instanceof HTMLElement) previousFocus.focus();
    };
  }, []);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const submitter = (event.nativeEvent as SubmitEvent).submitter;
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name")).trim();
    const email = String(form.get("email")).trim();
    const organisation = String(form.get("organisation")).trim();
    const phone = String(form.get("phone")).trim();
    const message = String(form.get("message")).trim();
    const subject = `Kenzed Tech Lab product enquiry — ${productName}`;
    const body = [
      `Product: ${productName}`,
      `Name: ${name}`,
      `Email: ${email}`,
      organisation && `Organisation: ${organisation}`,
      phone && `Phone: ${phone}`,
      message && `\n${message}`,
    ].filter(Boolean).join("\n");

    window.location.href = submitter?.getAttribute("value") === "email"
      ? `${emailHref}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
      : waHref(`${subject}\n\n${body}`);
  }

  return (
    <dialog
      ref={dialogRef}
      className={styles.dialog}
      aria-labelledby="kz-lead-title"
      aria-describedby="kz-lead-description"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <form className={styles.form} onSubmit={handleSubmit}>
        <header className={styles.header}>
          <h2 id="kz-lead-title">Enquire about {productName}</h2>
          <button className={styles.close} type="button" aria-label="Close enquiry" onClick={onClose}>×</button>
        </header>
        <p id="kz-lead-description">
          Add your details, then review and send your message in WhatsApp or email.
        </p>
        <div className={styles.fields}>
          <label>Name <input name="name" autoComplete="name" required maxLength={120} /></label>
          <label>Email <input name="email" type="email" autoComplete="email" required maxLength={254} /></label>
          <label>Organisation <input name="organisation" autoComplete="organization" maxLength={160} /></label>
          <label>Phone <input name="phone" type="tel" autoComplete="tel" maxLength={32} /></label>
        </div>
        <label>
          What would you like to discuss?
          <textarea name="message" rows={4} maxLength={800} />
        </label>
        <div className={styles.actions}>
          <button type="submit" className="kz-btn kz-btn-primary" value="whatsapp">Continue to WhatsApp</button>
          <button type="submit" className="kz-btn kz-btn-ghost" value="email">Open email draft</button>
        </div>
      </form>
    </dialog>
  );
}
