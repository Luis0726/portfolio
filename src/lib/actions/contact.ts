"use server";

import { Resend } from "resend";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export type ContactFormState = {
  status: "idle" | "success" | "error";
  message?: string;
  errors?: Partial<Record<"name" | "email" | "message", string>>;
};

function getString(formData: FormData, key: string) {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim() : "";
}

export async function sendContactMessage(
  _previousState: ContactFormState,
  formData: FormData,
): Promise<ContactFormState> {
  const name = getString(formData, "name");
  const email = getString(formData, "email");
  const message = getString(formData, "message");
  const company = getString(formData, "company");

  // Honeypot: los bots suelen rellenar este campo oculto.
  if (company) {
    return { status: "success", message: "¡Gracias! Tu mensaje fue enviado." };
  }

  const errors: ContactFormState["errors"] = {};

  if (name.length < 2 || name.length > 80) {
    errors.name = "Escribe tu nombre (entre 2 y 80 caracteres).";
  }

  if (email.length > 254 || !EMAIL_PATTERN.test(email)) {
    errors.email = "Escribe un correo electrónico válido.";
  }

  if (message.length < 10 || message.length > 2000) {
    errors.message = "El mensaje debe tener entre 10 y 2000 caracteres.";
  }

  if (Object.keys(errors).length > 0) {
    return { status: "error", message: "Revisa los campos marcados.", errors };
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;

  if (!apiKey || !to || !from) {
    console.error(
      "Contact form: faltan RESEND_API_KEY, CONTACT_TO_EMAIL o CONTACT_FROM_EMAIL.",
    );
    return {
      status: "error",
      message: "El formulario no está disponible en este momento.",
    };
  }

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from,
      to,
      replyTo: email,
      subject: `Nuevo mensaje de ${name.replace(/[\r\n]+/g, " ")}`,
      text: [`Nombre: ${name}`, `Correo: ${email}`, "", message].join("\n"),
    });

    if (error) {
      console.error("Contact form: error de Resend", error);
      return {
        status: "error",
        message: "No se pudo enviar el mensaje. Inténtalo de nuevo.",
      };
    }

    return { status: "success", message: "¡Gracias! Tu mensaje fue enviado." };
  } catch (error) {
    console.error("Contact form: error inesperado", error);
    return {
      status: "error",
      message: "No se pudo enviar el mensaje. Inténtalo de nuevo.",
    };
  }
}
