"use client";

import { useState, type FormEvent } from "react";
import styles from "./ContactFormClient.module.css";

export interface ContactFormLabels {
  nameLabel: string;
  contactInputLabel: string;
  subjectLabel: string;
  subjectDefault: string;
  subjects: {
    peace: string;
    security: string;
    admin: string;
    other: string;
  };
  messageLabel: string;
  submitBtn: string;
  feedbackNoApi: string;
  feedbackSending: string;
  feedbackSuccess: string;
  feedbackError: string;
  feedbackUnreachable: string;
}

interface ContactFormClientProps {
  apiBaseUrl: string;
  lang: string;
  labels: ContactFormLabels;
  formId?: string;
}

export default function ContactFormClient({
  apiBaseUrl,
  lang,
  labels,
  formId = "contact-form",
}: ContactFormClientProps) {
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<string>("");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const cleanBase = (apiBaseUrl || "").replace(/\/+$/, "");
    const data = new FormData(form);

    if (!cleanBase) {
      setFeedback(labels.feedbackNoApi);
      return;
    }

    setSubmitting(true);
    setFeedback(labels.feedbackSending);

    try {
      const response = await fetch(`${cleanBase}/api/v1/contact/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          full_name: String(data.get("fullName") || ""),
          contact_info: String(data.get("contactInfo") || ""),
          subject: String(data.get("subject") || ""),
          message: String(data.get("message") || ""),
          language: lang,
          website: String(data.get("website") || ""),
        }),
      });

      if (response.ok) {
        setFeedback(labels.feedbackSuccess);
        form.reset();
      } else {
        setFeedback(labels.feedbackError);
      }
    } catch {
      setFeedback(labels.feedbackUnreachable);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form id={formId} className={styles.contactForm} onSubmit={handleSubmit}>
      <div className={styles.hpField} aria-hidden="true">
        <label htmlFor={`${formId}-website`}>Website</label>
        <input
          type="text"
          id={`${formId}-website`}
          name="website"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <div className={styles.formGroup}>
        <label htmlFor={`${formId}-full-name`}>{labels.nameLabel}</label>
        <input
          type="text"
          id={`${formId}-full-name`}
          name="fullName"
          required
          maxLength={150}
        />
      </div>

      <div className={styles.formGroup}>
        <label htmlFor={`${formId}-email`}>{labels.contactInputLabel}</label>
        <input
          type="text"
          id={`${formId}-email`}
          name="contactInfo"
          required
          maxLength={180}
        />
      </div>

      <div className={styles.formGroup}>
        <label htmlFor={`${formId}-subject`}>{labels.subjectLabel}</label>
        <select id={`${formId}-subject`} name="subject" required defaultValue="">
          <option value="">{labels.subjectDefault}</option>
          <option value="peace-building">{labels.subjects.peace}</option>
          <option value="public-security">{labels.subjects.security}</option>
          <option value="administration">{labels.subjects.admin}</option>
          <option value="other">{labels.subjects.other}</option>
        </select>
      </div>

      <div className={styles.formGroup}>
        <label htmlFor={`${formId}-message`}>{labels.messageLabel}</label>
        <textarea
          id={`${formId}-message`}
          name="message"
          rows={5}
          required
          maxLength={4000}
        />
      </div>

      <button
        type="submit"
        className={`primary-button ${styles.submitBtn}`}
        disabled={submitting}
      >
        {labels.submitBtn}
      </button>

      {feedback && (
        <p className={styles.formFeedback} role="status" aria-live="polite">
          {feedback}
        </p>
      )}
    </form>
  );
}
