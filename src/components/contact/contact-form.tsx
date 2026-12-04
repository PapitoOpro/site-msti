"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, LoaderCircle, TriangleAlert } from "lucide-react";
import { useState, type ReactNode } from "react";
import { useForm, type DefaultValues, type FieldError, type UseFormRegisterReturn } from "react-hook-form";
import { submitContact } from "@/app/contato/actions";
import { buttonClasses } from "@/components/ui/button-link";
import {
  contactSchema,
  needOptions,
  segmentOptions,
  type ContactField,
  type ContactInput,
  type ContactResult,
} from "@/lib/contact-schema";
import type { ContactPrefill } from "@/lib/contact-prefill";
import { cn } from "@/lib/cn";

type ContactFormProps = { fallbackHref: string | null; fallbackLabel: string | null; prefill?: ContactPrefill };

/* Selects começam em "" (opção "Selecione"); o schema rejeita esse valor no envio. */
const emptyValues = { name: "", company: "", email: "", phone: "", segment: "", need: "", message: "", website: "" } as unknown as DefaultValues<ContactInput>;

const controlClasses =
  "w-full rounded-[4px] border border-line bg-white text-base font-normal text-ink outline-none transition-[border-color,box-shadow] focus:border-brand-violet focus:shadow-[0_0_0_3px_rgb(74_0_168/0.1)] aria-[invalid=true]:border-danger";

type FieldProps = {
  name: ContactField;
  label: string;
  error?: FieldError;
  className?: string;
  children: (props: { id: string; "aria-invalid": boolean; "aria-describedby"?: string }) => ReactNode;
};

function Field({ name, label, error, className, children }: FieldProps) {
  const id = `contato-${name}`;
  const errorId = `${id}-erro`;
  return (
    <div className={cn("grid content-start gap-2", className)}>
      <label htmlFor={id} className="text-sm font-semibold">
        {label} <span aria-hidden="true">*</span>
      </label>
      {children({ id, "aria-invalid": Boolean(error), "aria-describedby": error ? errorId : undefined })}
      {error ? (
        <p id={errorId} className="text-[13px] font-medium text-danger">
          {error.message}
        </p>
      ) : null}
    </div>
  );
}

function Select({ options, registration, ...props }: { options: string[]; registration: UseFormRegisterReturn; id: string }) {
  return (
    <select {...registration} {...props} className={cn(controlClasses, "h-12 px-3")}>
      <option value="" disabled>
        Selecione
      </option>
      {options.map((option) => (
        <option key={option} value={option}>
          {option}
        </option>
      ))}
    </select>
  );
}

const resultMessages: Record<Exclude<ContactResult["status"], "invalid">, string> = {
  success: "Mensagem enviada. Retornaremos o contato em breve.",
  unavailable: "O envio online está temporariamente indisponível. Seus dados não foram enviados.",
  "rate-limited": "Muitas tentativas em pouco tempo. Aguarde alguns minutos e tente novamente.",
  error: "Não foi possível enviar agora. Seus dados não foram enviados; tente novamente.",
};

export function ContactForm({ fallbackHref, fallbackLabel, prefill }: ContactFormProps) {
  const [result, setResult] = useState<ContactResult | null>(null);
  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
    mode: "onTouched",
    defaultValues: { ...emptyValues, ...prefill },
  });

  async function onSubmit(data: ContactInput) {
    setResult(null);
    let response: ContactResult;
    try {
      response = await submitContact(data);
    } catch {
      response = { status: "error" };
    }
    if (response.status === "invalid") {
      for (const [field, message] of Object.entries(response.fieldErrors)) {
        setError(field as ContactField, { type: "server", message });
      }
      return;
    }
    if (response.status === "success") reset(emptyValues);
    setResult(response);
  }

  const isSuccess = result?.status === "success";

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="relative border border-line border-t-2 border-t-brand-violet bg-white/90 p-5 shadow-[0_30px_80px_rgb(38_0_89/0.08)] backdrop-blur-sm sm:p-8" aria-describedby="contato-obrigatorios">
      <p id="contato-obrigatorios" className="mb-6 text-sm text-body">
        Campos marcados com * são obrigatórios.
      </p>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field name="name" label="Nome" error={errors.name}>
          {(props) => <input {...register("name")} {...props} autoComplete="name" className={cn(controlClasses, "h-12 px-3")} />}
        </Field>
        <Field name="company" label="Empresa" error={errors.company}>
          {(props) => <input {...register("company")} {...props} autoComplete="organization" className={cn(controlClasses, "h-12 px-3")} />}
        </Field>
        <Field name="email" label="E-mail" error={errors.email}>
          {(props) => <input {...register("email")} {...props} type="email" autoComplete="email" className={cn(controlClasses, "h-12 px-3")} />}
        </Field>
        <Field name="phone" label="Telefone / WhatsApp" error={errors.phone}>
          {(props) => <input {...register("phone")} {...props} type="tel" autoComplete="tel" inputMode="tel" className={cn(controlClasses, "h-12 px-3")} />}
        </Field>
        <Field name="segment" label="Segmento" error={errors.segment}>
          {(props) => <Select {...props} options={segmentOptions} registration={register("segment")} />}
        </Field>
        <Field name="need" label="Tipo de necessidade" error={errors.need}>
          {(props) => <Select {...props} options={needOptions} registration={register("need")} />}
        </Field>
        <Field name="message" label="Mensagem" error={errors.message} className="sm:col-span-2">
          {(props) => <textarea {...register("message")} {...props} rows={6} className={cn(controlClasses, "resize-y p-3")} />}
        </Field>
      </div>

      {/* Honeypot anti-spam: invisível para pessoas, ignorado por leitores de tela. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="contato-website">Website</label>
        <input id="contato-website" tabIndex={-1} autoComplete="off" {...register("website")} />
      </div>

      <div role="status" aria-live="polite" className="mt-6 empty:hidden">
        {result && result.status !== "invalid" ? (
          <div
            className={cn(
              "flex gap-3 border p-4 text-sm leading-relaxed",
              isSuccess ? "border-success/30 bg-success/5 text-success" : "border-danger/30 bg-danger/5 text-danger",
            )}
          >
            {isSuccess ? <CheckCircle2 className="size-5 shrink-0" aria-hidden="true" /> : <TriangleAlert className="size-5 shrink-0" aria-hidden="true" />}
            <p>
              {resultMessages[result.status]}
              {!isSuccess && fallbackHref && fallbackLabel ? (
                <>
                  {" "}
                  Se preferir, fale conosco por{" "}
                  <a href={fallbackHref} className="font-semibold underline" target="_blank" rel="noopener noreferrer">
                    {fallbackLabel}
                  </a>
                  .
                </>
              ) : null}
            </p>
          </div>
        ) : null}
      </div>

      <button type="submit" disabled={isSubmitting} className={buttonClasses("primary", "mt-6 w-full sm:w-auto")}>
        {isSubmitting ? (
          <>
            <LoaderCircle className="size-4 animate-spin" aria-hidden="true" /> Enviando…
          </>
        ) : (
          "Enviar mensagem"
        )}
      </button>
    </form>
  );
}
