// store/useContactStore.ts
import { create } from "zustand";
import { toast } from "sonner";

interface ContactFormData {
  name: string;
  email?: string;
  phone: string;
  subject: string;
  message?: string;
}

interface ContactState {
  isSubmitting: boolean;
  contacts: ContactFormData[];
  submitContact: (data: ContactFormData) => Promise<void>;
  fetchContacts: () => Promise<void>;
}

export const useContactStore = create<ContactState>((set, get) => ({
  isSubmitting: false,
  contacts: [],

  submitContact: async (data: ContactFormData) => {
    // Duplicate-submit guard (double click / Enter spam).
    if (get().isSubmitting) return;
    set({ isSubmitting: true });

    try {
      // POST /contact/submit is a public endpoint (no JWT in backend);
      // do not send an Authorization header from the public site.

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_KEY}/contact/submit`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ ...data, email: data.email ?? "", message: data.message ?? "" }),
        }
      );

      if (!response.ok) {
        throw new Error("Failed to submit contact");
      }

      const result = await response.json();

      toast.success("Tack! Meddelandet har skickats.", {
        description: "Vi återkommer så snart som möjligt.",
      });

      return result;
    } catch (error) {
      toast.error("Meddelandet kunde inte skickas just nu", {
        description:
          "Försök igen, eller ring oss på 010-808 56 25 så hjälper vi dig direkt.",
      });
      throw error;
    } finally {
      set({ isSubmitting: false });
    }
  },

  fetchContacts: async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_KEY}/contact`,
        {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (!response.ok) {
        throw new Error("Failed to fetch contacts");
      }

      const contacts = await response.json();
      set({ contacts });
    } catch (error) {
      toast.error("Kunde inte hämta kontakter");
    }
  },
}));
