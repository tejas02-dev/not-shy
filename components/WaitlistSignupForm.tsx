"use client";

import { submitWaitlistEmail, type WaitlistFormState } from "@/app/actions/waitlist";
import { plusJakartaSans } from "@/app/fonts";
import { useActionState, useEffect, useRef } from "react";

type WaitlistSignupFormProps = {
  inputId: string;
  formClassName: string;
  inputClassName: string;
  buttonClassName: string;
};

export function WaitlistSignupForm({
  inputId,
  formClassName,
  inputClassName,
  buttonClassName,
}: WaitlistSignupFormProps) {
  const [state, formAction, isPending] = useActionState<
    WaitlistFormState,
    FormData
  >(submitWaitlistEmail, null);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state?.ok) {
      formRef.current?.reset();
    }
  }, [state?.ok]);

  return (
    <div className="w-full">
      <form ref={formRef} action={formAction} className={formClassName}>
        <label htmlFor={inputId} className="sr-only">
          Email for waitlist
        </label>
        <input
          id={inputId}
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="you@email.com"
          disabled={isPending}
          className={inputClassName}
        />
        <button
          type="submit"
          disabled={isPending}
          className={buttonClassName}
        >
          {isPending ? (
            <span className="inline-flex items-center gap-2">
              <span
                className="h-4 w-4 animate-spin rounded-full border-2 border-[#0b0b0b] border-t-transparent"
                aria-hidden
              />
              Sending…
            </span>
          ) : (
            "Join Waitlist"
          )}
        </button>
      </form>

      {state?.error ? (
        <p
          className={`${plusJakartaSans.className} mt-2 text-center text-sm text-red-400`}
          role="alert"
        >
          {state.error}
        </p>
      ) : null}

      {state?.duplicate ? (
        <p
          className="mt-2 text-center text-sm text-[#9ca3af]"
          role="status"
        >
          You&apos;re already on the list—thank you!
        </p>
      ) : null}

      {state?.ok ? (
        <p
          className="mt-2 text-center text-sm text-[#b4b5f5]"
          role="status"
        >
          You&apos;re on the list. We&apos;ll email you when we launch.
        </p>
      ) : null}
    </div>
  );
}
