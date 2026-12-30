"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { getCurrentUser, login } from "../lib/auth";
import styles from "./LoginClient.module.css";

interface LoginClientProps {
  base: string;
  eyebrow: string;
  heading: string;
  description: string;
  usernameLabel: string;
  passwordLabel: string;
  submitLabel: string;
  submittingLabel: string;
  errorLabel: string;
  accountHelp: string;
  accountRequest: string;
}

export default function LoginClient({
  base,
  eyebrow,
  heading,
  description,
  usernameLabel,
  passwordLabel,
  submitLabel,
  submittingLabel,
  errorLabel,
  accountHelp,
  accountRequest,
}: LoginClientProps) {
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const accountUrl = `${base}/account`;

  useEffect(() => {
    let active = true;
    void getCurrentUser()
      .then((user) => {
        if (active && user) {
          router.replace(accountUrl);
        }
      })
      .catch((error: unknown) => {
        console.error("Unable to check Django login state.", error);
      });
    return () => {
      active = false;
    };
  }, [accountUrl, router]);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    setErrorMsg("");

    const data = new FormData(e.currentTarget);
    try {
      await login(
        String(data.get("username") || "").trim(),
        String(data.get("password") || "")
      );
      router.push(accountUrl);
    } catch (error) {
      console.error("Django login failed.", error);
      setErrorMsg(errorLabel);
      setSubmitting(false);
    }
  };

  return (
    <div className={`container ${styles.authShell}`}>
      <div className={`card ${styles.authCard}`}>
        <span className="section-label">{eyebrow}</span>
        <h2>{heading}</h2>
        <p className={styles.authLead}>{description}</p>
        <form className={styles.authForm} onSubmit={handleSubmit}>
          <label>
            <span>{usernameLabel}</span>
            <input name="username" autoComplete="username" required />
          </label>
          <label>
            <span>{passwordLabel}</span>
            <input
              name="password"
              type="password"
              autoComplete="current-password"
              required
            />
          </label>
          <button className="primary-button" type="submit" disabled={submitting}>
            {submitting ? submittingLabel : submitLabel}
          </button>
        </form>
        {errorMsg && (
          <p
            className={`${styles.authStatus} ${styles.isError}`}
            role="status"
            aria-live="polite"
          >
            {errorMsg}
          </p>
        )}
        <p className={styles.authHelp}>
          {accountHelp}
          <Link className="text-link" href={`${base}/signup`}>
            {accountRequest}
          </Link>
        </p>
      </div>
    </div>
  );
}
