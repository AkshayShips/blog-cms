"use client";
import { useActionState } from "react";
import { inputClass, labelClass, primaryBtn } from "@/components/admin/ui";
import { signIn, type LoginState } from "./actions";

export function LoginForm() {
  const [state, formAction, pending] = useActionState<LoginState, FormData>(
    signIn,
    {},
  );

  return (
    <form action={formAction} className="space-y-4">
      <div>
        <label htmlFor="email" className={labelClass}>
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          required
          className={inputClass}
        />
      </div>
      <div>
        <label htmlFor="password" className={labelClass}>
          Password
        </label>
        <input
          id="password"
          name="password"
          type="password"
          autoComplete="current-password"
          required
          className={inputClass}
        />
      </div>
      {state.error && (
        <p role="alert" className="text-sm text-emergency">
          {state.error}
        </p>
      )}
      <button type="submit" disabled={pending} className={primaryBtn}>
        {pending ? "Signing in…" : "Sign in"}
      </button>
    </form>
  );
}
