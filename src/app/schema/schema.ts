import { z } from "zod";

// --- Normalizers: accept the formats people actually type ---
// Phone: spaces, dashes, parentheses and +46/0046 are fine.
// "070 123 45 67", "070-123 45 67", "+46 70 123 45 67" -> "0701234567"
export function normalizePhone(raw: string): string {
  let v = String(raw || "").replace(/[\s\-().]/g, "");
  if (v.startsWith("+46")) v = "0" + v.slice(3);
  else if (v.startsWith("0046")) v = "0" + v.slice(4);
  else if (!v.startsWith("0") && /^[1-9]/.test(v)) v = "0" + v;
  return v;
}
const isValidPhone = (v: string) => /^0[1-9]\d{7,9}$/.test(v);
const phoneField = z
  .string()
  .min(1, "Telefonnummer är obligatoriskt")
  .transform(normalizePhone)
  .refine(isValidPhone, "Ogiltigt telefonnummer – skriv t.ex. 070 123 45 67");

// Personnummer: ÅÅMMDD-XXXX, ÅÅÅÅMMDD-XXXX, with or without dash/plus.
// "19900101-1234", "9001011234", "900101-1234" -> "900101-1234"
export function normalizePersonnummer(raw: string): string {
  const v = String(raw || "").replace(/\s/g, "");
  const m = v.match(/^(\d{6}|\d{8})[-+]?(\d{4})$/);
  if (!m) return v;
  const date = m[1].length === 8 ? m[1].slice(2) : m[1];
  return `${date}-${m[2]}`;
}
const isValidPersonnummer = (v: string) => {
  const m = v.match(/^(\d{2})(\d{2})(\d{2})-(\d{4})$/);
  if (!m) return false;
  const month = Number(m[2]);
  const day = Number(m[3]);
  // Day 61-91 = samordningsnummer (day + 60).
  return month >= 1 && month <= 12 && ((day >= 1 && day <= 31) || (day >= 61 && day <= 91));
};
const personnummerField = (requiredMsg: string) =>
  z
    .string()
    .min(1, requiredMsg)
    .transform(normalizePersonnummer)
    .refine(
      isValidPersonnummer,
      "Personnummer måste vara ÅÅMMDD-XXXX eller ÅÅÅÅMMDD-XXXX",
    );

// Validation schema for the initial booking form
export const initialBookingSchema = z.object({
  size: z
    .number()
    .min(1, "Storlek måste vara minst 1 m³")
    .max(500, "Storlek kan inte överstiga 500 m³"),
  fromPostcode: z
    .string()
    .min(1, "Postnummer (från) är obligatoriskt")
    .regex(/^\d{5}$/, "Postnummer måste vara 5 siffror"),
  toPostcode: z
    .string()
    .min(1, "Postnummer (till) är obligatoriskt")
    .regex(/^\d{5}$/, "Postnummer måste vara 5 siffror"),
});

// Validation schema for the booking details form

export const bookingDetailsSchema = z.object({
  name: z
    .string()
    .min(2, "Namn måste vara minst 2 tecken")
    .max(100, "Namn kan inte vara längre än 100 tecken"),
  email: z
    .string()
    .min(1, "E-post är obligatoriskt")
    .email("Ogiltig e-postadress"),
  phone: phoneField,
  date: z
    .string()
    .min(1, "Datum är obligatoriskt")
    .refine((date) => {
      const selected = new Date(date);
      const earliest = new Date();
      earliest.setHours(0, 0, 0, 0);
      earliest.setDate(earliest.getDate() + 1); // earliest tomorrow
      return selected >= earliest;
    }, "Välj ett datum från och med i morgon"),
  // Mandatory: needed for invoice and RUT-avdrag (Ali 2026-12-29).
  pnr: personnummerField(
    "Personnummer är obligatoriskt – behövs för faktura och RUT-avdrag",
  ),
  keys: z
    .enum(["Jag ska lämna nycklarna till er", "Jag ska vara hemma"])
    .optional()
    .or(z.literal("")),

  addressStreet: z
    .string()
    .min(1, "Adress är obligatorisk")
    .max(200, "Adress kan inte vara längre än 200 tecken"),
  message: z
    .string()
    .max(1000, "Meddelandet kan inte vara längre än 1000 tecken")
    .optional(),
});
export const ByggDetailsSchema = z.object({
  name: z
    .string()
    .min(2, "Namn måste vara minst 2 tecken")
    .max(100, "Namn kan inte vara längre än 100 tecken"),
  email: z
    .string()
    .min(1, "E-post är obligatoriskt")
    .email("Ogiltig e-postadress"),
  phone: phoneField,
  date: z
    .string()
    .min(1, "Datum är obligatoriskt")
    .refine((date) => {
      const selected = new Date(date);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      return selected >= today;
    }, "Datum kan inte vara i det förflutna"),
  pnr: personnummerField("Personnummer är obligatoriskt"),
  addressStreet: z
    .string()
    .min(1, "Gatuadress är obligatorisk")
    .max(200, "Gatuadress kan inte vara längre än 200 tecken"),
  message: z
    .string()
    .max(1000, "Meddelandet kan inte vara längre än 1000 tecken")
    .optional(),
  cleanType: z.enum(["typical", "inspection"]).optional(),
});

export const kontaktSchema = z.object({
  // Required: name, phone and service. Optional: e-mail and message.
  name: z.string().min(2, "Namn måste vara minst 2 tecken"),
  email: z
    .union([z.literal(""), z.string().email("Ogiltig e-postadress")])
    .optional(),
  phone: phoneField,
  subject: z
    .string()
    .min(1, "Välj en tjänst")
    .max(100, "Tjänsten kan inte vara längre än 100 tecken"),
  message: z
    .string()
    .max(2000, "Meddelandet kan inte vara längre än 2000 tecken")
    .optional(),
});

export const foretagstadSchema = z.object({
  name: z.string().min(2, "Kontaktperson krävs"),
  kvm: z.string().min(1, "Kvadratmeter krävs"),
  adress: z.string().min(3, "Adress krävs"),
  postalcode: z.string().min(5, "Postnummer krävs"),
  city: z.string().min(2, "Ort krävs"),
  email: z.string().email("Ogiltig e-postadress"),
  phone: z.string().min(10, "Telefonnummer krävs"),
  subject: z.string().min(2, "Ämne krävs"),
  message: z.string().min(10, "Meddelande måste vara minst 10 tecken"),
});

export const initialCleaningSchema = z.object({
  size: z
    .number()
    .min(1, "Storlek måste vara minst 1 m³")
    .max(500, "Storlek kan inte överstiga 500 m³"),
  fromPostcode: z
    .string()
    .min(1, "Postnummer (från) är obligatoriskt")
    .regex(/^\d{5}$/, "Postnummer måste vara 5 siffror"),
});

export type InitialBookingData = z.infer<typeof initialBookingSchema>;
export type BookingDetailsData = z.infer<typeof bookingDetailsSchema>;
export type initialCleaningSchema = z.infer<typeof initialCleaningSchema>;
export type KontaktData = z.infer<typeof kontaktSchema>;

// Helper to get user-friendly error messages
export function getValidationErrors(error: z.ZodError): Record<string, string> {
  const errors: Record<string, string> = {};
  error.issues.forEach((err) => {
    const path = err.path.join(".");
    errors[path] = err.message;
  });
  return errors;
}
