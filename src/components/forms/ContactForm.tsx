"use client";

import { motion } from "motion/react";
import { useActionState, useEffect, useRef } from "react";
import {
  sendContactMessage,
  type ContactFormState,
} from "@/lib/actions/contact";

const initialState: ContactFormState = { status: "idle" };

const inputClasses =
  "w-full rounded-lg border border-foreground/15 bg-transparent px-3 py-2 text-sm outline-none transition-colors placeholder:text-foreground/40 focus:border-foreground/40 focus-visible:ring-2 focus-visible:ring-foreground/20";

export default function ContactForm() {
  const [state, formAction, isPending] = useActionState(
    sendContactMessage,
    initialState,
  );
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.status === "success") {
      formRef.current?.reset();
    }
  }, [state]);

  return (
    <form
      ref={formRef}
      action={formAction}
      className="relative max-w-xl space-y-4"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="mb-1.5 block font-mono text-xs text-foreground/70"
          >
            Nombre
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            minLength={2}
            maxLength={80}
            autoComplete="name"
            placeholder="Tu nombre"
            aria-invalid={Boolean(state.errors?.name)}
            aria-describedby={
              state.errors?.name ? "contact-name-error" : undefined
            }
            className={inputClasses}
          />
          {state.errors?.name && (
            <p
              id="contact-name-error"
              className="mt-1.5 text-xs text-red-600 dark:text-red-400"
            >
              {state.errors.name}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="mb-1.5 block font-mono text-xs text-foreground/70"
          >
            Correo
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            maxLength={254}
            autoComplete="email"
            placeholder="tu@correo.com"
            aria-invalid={Boolean(state.errors?.email)}
            aria-describedby={
              state.errors?.email ? "contact-email-error" : undefined
            }
            className={inputClasses}
          />
          {state.errors?.email && (
            <p
              id="contact-email-error"
              className="mt-1.5 text-xs text-red-600 dark:text-red-400"
            >
              {state.errors.email}
            </p>
          )}
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="mb-1.5 block font-mono text-xs text-foreground/70"
        >
          Mensaje
        </label>
        <textarea
          id="contact-message"
          name="message"
          required
          minLength={10}
          maxLength={2000}
          rows={5}
          placeholder="Cuéntame sobre tu proyecto o propuesta."
          aria-invalid={Boolean(state.errors?.message)}
          aria-describedby={
            state.errors?.message ? "contact-message-error" : undefined
          }
          className={`${inputClasses} resize-y`}
        />
        {state.errors?.message && (
          <p
            id="contact-message-error"
            className="mt-1.5 text-xs text-red-600 dark:text-red-400"
          >
            {state.errors.message}
          </p>
        )}
      </div>

      <div aria-hidden="true" className="absolute top-0 left-[-9999px]">
        <label htmlFor="contact-company">Empresa</label>
        <input
          id="contact-company"
          name="company"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <motion.button
          type="submit"
          disabled={isPending}
          whileTap={{ scale: 0.98 }}
          transition={{ duration: 0.15, ease: "easeOut" }}
          className="inline-flex items-center justify-center rounded-lg bg-foreground px-4 py-2 font-mono text-sm text-background transition-opacity hover:opacity-80 focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isPending ? "Enviando…" : "Enviar mensaje"}
        </motion.button>

        <p
          aria-live="polite"
          role="status"
          className={
            state.status === "success"
              ? "text-sm text-emerald-600 dark:text-emerald-400"
              : "text-sm text-red-600 dark:text-red-400"
          }
        >
          {state.message}
        </p>
      </div>
    </form>
  );
}
