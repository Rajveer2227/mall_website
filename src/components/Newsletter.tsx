"use client";

import { useState } from "react";
import { Arrow } from "./Icons";
import s from "./Footer.module.css";

/** Pitch build: no email service is wired; the form validates and confirms locally. */
export default function Newsletter() {
  const [state, setState] = useState<"idle" | "error" | "done">("idle");
  return (
    <form
      className={s.form}
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        const v = new FormData(e.currentTarget).get("email")?.toString() ?? "";
        setState(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? "done" : "error");
      }}
    >
      {state === "done" ? (
        <p className={s.done} role="status">You&apos;re on the list. See you at Kronic City.</p>
      ) : (
        <>
          <label htmlFor="nl-email" className="sr-only">Email address</label>
          <input id="nl-email" name="email" type="email" autoComplete="email" placeholder="Your email address" aria-invalid={state === "error"} aria-describedby="nl-err" />
          <button type="submit" aria-label="Sign up"><Arrow /></button>
          <p id="nl-err" className={s.err} role="alert">{state === "error" ? "That email doesn't look right. Check it and try again." : ""}</p>
        </>
      )}
    </form>
  );
}
