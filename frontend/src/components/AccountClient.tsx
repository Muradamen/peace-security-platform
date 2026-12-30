"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  getCurrentUser,
  logout,
  updateCurrentUserProfile,
  type AuthUser,
} from "../lib/auth";
import styles from "./AccountClient.module.css";

interface AccountClientProps {
  base: string;
  accountLabel: string;
  loadingLabel: string;
  guestTitle: string;
  guestDescription: string;
  loginLabel: string;
  profileTitle: string;
  usernameLabel: string;
  emailLabel: string;
  roleLabel: string;
  firstNameLabel: string;
  lastNameLabel: string;
  jobTitleLabel: string;
  departmentLabel: string;
  phoneLabel: string;
  saveLabel: string;
  savingLabel: string;
  savedLabel: string;
  errorLabel: string;
  signOutLabel: string;
}

type ViewState = "loading" | "error" | "guest" | "profile";

export default function AccountClient({
  base,
  accountLabel,
  loadingLabel,
  guestTitle,
  guestDescription,
  loginLabel,
  profileTitle,
  usernameLabel,
  emailLabel,
  roleLabel,
  firstNameLabel,
  lastNameLabel,
  jobTitleLabel,
  departmentLabel,
  phoneLabel,
  saveLabel,
  savingLabel,
  savedLabel,
  errorLabel,
  signOutLabel,
}: AccountClientProps) {
  const router = useRouter();
  const [view, setView] = useState<ViewState>("loading");
  const [user, setUser] = useState<AuthUser | null>(null);
  const [formValues, setFormValues] = useState({
    first_name: "",
    last_name: "",
    job_title: "",
    department_name: "",
    phone_number: "",
  });
  const [saving, setSaving] = useState(false);
  const [statusMsg, setStatusMsg] = useState("");
  const [statusIsError, setStatusIsError] = useState(false);

  const syncUser = (nextUser: AuthUser) => {
    setUser(nextUser);
    setFormValues({
      first_name: nextUser.first_name || "",
      last_name: nextUser.last_name || "",
      job_title: nextUser.job_title || "",
      department_name: nextUser.department_name || "",
      phone_number: nextUser.phone_number || "",
    });
  };

  useEffect(() => {
    let active = true;
    void getCurrentUser()
      .then((loaded) => {
        if (!active) return;
        if (!loaded) {
          setView("guest");
          return;
        }
        syncUser(loaded);
        setView("profile");
      })
      .catch((error: unknown) => {
        console.error("Unable to load Django account profile.", error);
        if (active) setView("error");
      });
    return () => {
      active = false;
    };
  }, []);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSaving(true);
    setStatusMsg("");
    setStatusIsError(false);

    try {
      const updated = await updateCurrentUserProfile({
        first_name: formValues.first_name.trim(),
        last_name: formValues.last_name.trim(),
        job_title: formValues.job_title.trim(),
        department_name: formValues.department_name.trim(),
        phone_number: formValues.phone_number.trim(),
      });
      syncUser(updated);
      setStatusMsg(savedLabel);
    } catch (error) {
      console.error("Unable to update Django account profile.", error);
      setStatusMsg(errorLabel);
      setStatusIsError(true);
    } finally {
      setSaving(false);
    }
  };

  const handleSignOut = async () => {
    try {
      await logout();
    } catch (error) {
      console.error("Django logout failed.", error);
    } finally {
      router.push(`${base}/login`);
    }
  };

  return (
    <div className={`container ${styles.accountShell}`}>
      {view === "loading" && (
        <div className={`card ${styles.accountCard}`} role="status">
          <p>{loadingLabel}</p>
        </div>
      )}

      {view === "error" && (
        <div className={`card ${styles.accountCard}`} role="alert">
          <p>{errorLabel}</p>
        </div>
      )}

      {view === "guest" && (
        <div className={`card ${styles.accountCard}`}>
          <span className="section-label">{accountLabel}</span>
          <h2>{guestTitle}</h2>
          <p>{guestDescription}</p>
          <Link className="primary-button" href={`${base}/login`}>
            {loginLabel}
          </Link>
        </div>
      )}

      {view === "profile" && user && (
        <div className={`card ${styles.accountCard}`}>
          <div className={styles.profileHeading}>
            <div>
              <span className="section-label">{roleLabel}</span>
              <h2>{profileTitle}</h2>
            </div>
            <button
              type="button"
              className={styles.secondaryButton}
              onClick={handleSignOut}
            >
              {signOutLabel}
            </button>
          </div>

          <dl className={styles.accountIdentifiers}>
            <div>
              <dt>{usernameLabel}</dt>
              <dd>{user.username || ""}</dd>
            </div>
            <div>
              <dt>{emailLabel}</dt>
              <dd>{user.email || ""}</dd>
            </div>
            <div>
              <dt>{roleLabel}</dt>
              <dd>{user.role_display || ""}</dd>
            </div>
          </dl>

          <form className={styles.profileForm} onSubmit={handleSubmit}>
            <label>
              <span>{firstNameLabel}</span>
              <input
                name="first_name"
                maxLength={150}
                value={formValues.first_name}
                onChange={(e) =>
                  setFormValues((prev) => ({ ...prev, first_name: e.target.value }))
                }
              />
            </label>
            <label>
              <span>{lastNameLabel}</span>
              <input
                name="last_name"
                maxLength={150}
                value={formValues.last_name}
                onChange={(e) =>
                  setFormValues((prev) => ({ ...prev, last_name: e.target.value }))
                }
              />
            </label>
            <label>
              <span>{jobTitleLabel}</span>
              <input
                name="job_title"
                maxLength={150}
                value={formValues.job_title}
                onChange={(e) =>
                  setFormValues((prev) => ({ ...prev, job_title: e.target.value }))
                }
              />
            </label>
            <label>
              <span>{departmentLabel}</span>
              <input
                name="department_name"
                maxLength={150}
                value={formValues.department_name}
                onChange={(e) =>
                  setFormValues((prev) => ({ ...prev, department_name: e.target.value }))
                }
              />
            </label>
            <label>
              <span>{phoneLabel}</span>
              <input
                name="phone_number"
                maxLength={40}
                value={formValues.phone_number}
                onChange={(e) =>
                  setFormValues((prev) => ({ ...prev, phone_number: e.target.value }))
                }
              />
            </label>
            <button className="primary-button" type="submit" disabled={saving}>
              {saving ? savingLabel : saveLabel}
            </button>
            {statusMsg && (
              <p
                className={`${styles.profileStatus} ${statusIsError ? styles.isError : ""}`}
                role="status"
                aria-live="polite"
              >
                {statusMsg}
              </p>
            )}
          </form>
        </div>
      )}
    </div>
  );
}
