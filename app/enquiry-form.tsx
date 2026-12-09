"use client";

import { ChangeEvent, FormEvent, ReactNode, useEffect, useRef, useState } from "react";

type FieldErrors = Record<string, string>;
type ApiResult = {
  ok?: boolean;
  code?: string;
  fieldErrors?: FieldErrors;
};

const fieldLabels: Record<string, string> = {
  name: "Full name",
  email: "Email address",
  company: "Company name",
  phone: "Phone number",
  enquiryType: "Enquiry type",
  message: "Message",
  consent: "Consent",
  serviceType: "Service type",
  cargo: "Cargo description",
  collection: "Collection address",
  delivery: "Delivery address",
  date: "Preferred collection date",
  deadline: "Delivery deadline",
  notes: "Additional information",
  form: "Form",
};

const errorMessages: Record<string, string> = {
  INVALID_ORIGIN: "We could not verify this form submission. Refresh the page and try again.",
  INVALID_JSON: "We could not read the form submission. Please try again.",
  PAYLOAD_TOO_LARGE: "Please shorten the information in the form and try again.",
  RATE_LIMITED: "Too many requests. Please wait before trying again.",
  IDEMPOTENCY_CONFLICT: "The details changed after an earlier submission. Submit again to send the updated enquiry as a new request.",
  SERVICE_UNAVAILABLE: "Enquiries are temporarily unavailable. Please try again later or contact us directly.",
  DEPENDENCY_ERROR: "We could not send your enquiry right now. Please try again or contact us directly.",
};

function isFormField(target: EventTarget | null): target is HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement {
  return target instanceof HTMLInputElement || target instanceof HTMLSelectElement || target instanceof HTMLTextAreaElement;
}

export function EnquiryForm({ kind, className, children }: { kind: "contact" | "quote"; className: string; children: ReactNode }) {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [message, setMessage] = useState("");
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const formRef = useRef<HTMLFormElement | null>(null);
  const idempotencyKey = useRef<string | null>(null);

  useEffect(() => {
    const form = formRef.current;
    if (!form) return;
    const controls = Array.from(form.querySelectorAll("input[name], select[name], textarea[name]")) as unknown as Array<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>;

    controls.forEach((control) => {
      const errorId = `enquiry-${kind}-${control.name}-error`;
      const error = fieldErrors[control.name];
      const describedBy = new Set((control.getAttribute("aria-describedby") ?? "").split(/\s+/).filter(Boolean));
      if (error) {
        if (!control.id) control.id = `enquiry-${kind}-${control.name}`;
        control.setAttribute("aria-invalid", "true");
        describedBy.add(errorId);
        control.setAttribute("aria-describedby", [...describedBy].join(" "));
        return;
      }

      control.removeAttribute("aria-invalid");
      describedBy.delete(errorId);
      if (describedBy.size) control.setAttribute("aria-describedby", [...describedBy].join(" "));
      else control.removeAttribute("aria-describedby");
    });
  }, [fieldErrors, kind]);

  function focusField(name: string) {
    const controls = formRef.current?.querySelectorAll("input[name], select[name], textarea[name]");
    const fields = Array.from(controls ?? []) as unknown as Array<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>;
    const field = fields.find((control) => control.name === name);
    field?.focus();
  }

  function handleInvalid(event: FormEvent<HTMLFormElement>) {
    const target = event.target;
    if (!isFormField(target) || !target.name) return;
    event.preventDefault();
    setFieldErrors((current) => ({ ...current, [target.name]: target.validationMessage }));
    setStatus("error");
    setMessage("Please correct the highlighted details before sending.");
  }

  function handleChange(event: ChangeEvent<HTMLFormElement>) {
    const target = event.target;
    if (!isFormField(target) || !target.name) return;
    setFieldErrors((current) => {
      if (!current[target.name]) return current;
      const next = { ...current };
      delete next[target.name];
      return next;
    });
    if (status === "error") {
      setStatus("idle");
      setMessage("");
    }
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus("sending");
    setMessage("");
    setFieldErrors({});
    const entries = Object.fromEntries(new FormData(form));
    const payload = {
      ...entries,
      kind,
      idempotencyKey: idempotencyKey.current ??= crypto.randomUUID(),
      bonded: entries.bonded === "on",
      reefer: entries.reefer === "on",
      dangerousGoods: entries.dangerousGoods === "on",
      importExport: entries.importExport === "on",
      consent: entries.consent === "on",
    };

    try {
      const response = await fetch("/api/enquiries", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(payload) });
      const result = await response.json() as ApiResult;
      if (!response.ok || result.ok !== true) {
        if (result.code === "VALIDATION_ERROR") {
          setFieldErrors(result.fieldErrors ?? { form: "Please check your details and try again." });
          setStatus("error");
          setMessage("Please correct the highlighted details before sending.");
          return;
        }
        if (result.code === "IDEMPOTENCY_CONFLICT") idempotencyKey.current = null;
        setStatus("error");
        setMessage(errorMessages[result.code ?? ""] ?? "We could not send your enquiry right now. Please try again or contact us directly.");
        return;
      }

      form.reset();
      idempotencyKey.current = null;
      setStatus("success");
      setMessage("Thank you. Your enquiry has been received and our team will respond as soon as possible.");
    } catch {
      setStatus("error");
      setMessage("We could not send your enquiry right now. Please try again or contact us directly.");
    }
  }

  const errorEntries = Object.entries(fieldErrors);
  return <form ref={formRef} className={className} onSubmit={submit} onInvalid={handleInvalid} onChange={handleChange} aria-busy={status === "sending"}>
    <label className="form-honeypot" aria-hidden="true">Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
    {errorEntries.length > 0 && <div className="form-errors" role="alert" aria-labelledby={`enquiry-${kind}-errors-title`}>
      <strong id={`enquiry-${kind}-errors-title`}>Please check these details:</strong>
      <ul>{errorEntries.map(([name, error]) => <li key={name} id={`enquiry-${kind}-${name}-error`}>
        <button type="button" onClick={() => focusField(name)}>{fieldLabels[name] ?? "Form"}: {error}</button>
      </li>)}</ul>
    </div>}
    {children}
    <button className="button button-primary submit-button" type="submit" disabled={status === "sending"}>
      {status === "sending" ? "Sending…" : "Send enquiry"}
    </button>
    <p className={`form-status ${status}`} role="status" aria-live="polite">{message}</p>
  </form>;
}
