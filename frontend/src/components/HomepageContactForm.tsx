"use client";

import { useState, type FormEvent } from "react";
import styles from "./HomepageContactForm.module.css";

interface HomepageContactFormProps {
  apiBaseUrl: string;
  lang: string;
  nameLabel: string;
  emailLabel: string;
  subjectLabel: string;
  subjectPlaceholder: string;
  subjects: Array<{ value: string; label: string }>;
  messageLabel: string;
  submitLabel: string;
  submittingLabel: string;
  successMessage: string;
  errorMessage: string;
  offlineFormMessage: string;
  networkErrorMessage: string;
  validationMessage: string;
}

export default function HomepageContactForm({
  apiBaseUrl,
  lang,
  nameLabel,
  emailLabel,
  subjectLabel,
  subjectPlaceholder,
  subjects,
  messageLabel,
  submitLabel,
  submittingLabel,
  successMessage,
  errorMessage,
  offlineFormMessage,
  networkErrorMessage,
  validationMessage,
}: HomepageContactFormProps) {
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState("");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const cleanBase = (apiBaseUrl || "").replace(/\/+$/, "");
    const data = new FormData(form);

    const fullName = String(data.get("fullName") || "").trim();
    const contactInfo = String(data.get("contactInfo") || "").trim();
    const subject = String(data.get("subject") || "").trim();
    const message = String(data.get("message") || "").trim();
    const website = String(data.get("website") || "").trim();

    if (!fullName || !contactInfo || !subject || !message) {
      setFeedback(validationMessage || "Please complete all fields.");
      return;
    }

    if (!cleanBase) {
      setFeedback(offlineFormMessage);
      return;
    }

    setSubmitting(true);
    setFeedback(submittingLabel || "Sending...");

    try {
      const res = await fetch(`${cleanBase}/api/v1/contact/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          full_name: fullName,
          contact_info: contactInfo,
          subject,
          message,
          language: lang,
          website,
        }),
      });

      if (res.ok) {
        setFeedback(successMessage || "Submitted.");
        form.reset();
      } else {
        setFeedback(errorMessage || "Submission error.");
      }
    } catch {
      setFeedback(networkErrorMessage || "Service unavailable.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form className={styles.homepageContactForm} onSubmit={handleSubmit}>
      <div className={styles.hpField} aria-hidden="true">
        <label htmlFor="hp-website">Website</label>
        <input
          type="text"
          id="hp-website"
          name="website"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <div className={styles.formGroup}>
        <label htmlFor="home-full-name">{nameLabel}</label>
        <input id="home-full-name" name="fullName" type="text" required maxLength={150} />
      </div>

      <div className={styles.formGroup}>
        <label htmlFor="home-contact-info">{emailLabel}</label>
        <input
          id="home-contact-info"
          name="contactInfo"
          type="text"
          required
          maxLength={180}
        />
      </div>

      <div className={styles.formGroup}>
        <label htmlFor="home-subject">{subjectLabel}</label>
        <select id="home-subject" name="subject" required defaultValue="">
          <option value="">{subjectPlaceholder}</option>
          {subjects.map((subj) => (
            <option key={subj.value} value={subj.value}>
              {subj.label}
            </option>
          ))}
        </select>
      </div>

      <div className={styles.formGroup}>
        <label htmlFor="home-message">{messageLabel}</label>
        <textarea id="home-message" name="message" rows={4} required maxLength={4000} />
      </div>

      <button type="submit" className="primary-button" disabled={submitting}>
        {submitLabel}
      </button>

      {feedback && (
        <p className={styles.formFeedback} role="status" aria-live="polite">
          {feedback}
        </p>
      )}
    </form>
  );
}
