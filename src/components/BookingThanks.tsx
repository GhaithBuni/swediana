"use client";

import React from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Mail, Phone, Info } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

/**
 * Thank-you page. Reads NO query params: booking redirects must not
 * carry name/email/phone/date/order id in the URL (privacy, and the
 * booking number is sequential/guessable). Details are in the
 * confirmation email instead. Works identically on direct visit,
 * refresh and shared link, and fires no conversion event (that
 * already happened in the form after backend success).
 * tel:/mailto: are plain anchors so AnalyticsEvents tracks
 * phone_click/email_click exactly once.
 */
export default function BookingThanks() {
  return (
    <div className="min-h-screen w-full bg-background pt-16">
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mt-10 mb-8">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 120, damping: 14 }}
            className="inline-flex items-center justify-center"
          >
            <CheckCircle2 className="h-16 w-16 text-green-500" aria-hidden />
          </motion.div>

          <motion.h1
            initial={{ y: 8, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="mt-4 text-4xl font-semibold text-primary-foreground"
          >
            Tack för din bokning!
          </motion.h1>

          <p className="mt-2 text-foreground/80">
            Vi har tagit emot din förfrågan. En bekräftelse med
            prisdetaljer skickas till din e-post.
          </p>
        </div>

        <div className="mx-auto max-w-2xl space-y-6">
          <Card className="rounded-2xl">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2">
                <Info className="h-5 w-5" />
                Nästa steg
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <ul className="space-y-2 text-sm text-foreground/90">
                <li className="flex items-start gap-2">
                  <Mail className="h-4 w-4 mt-0.5" />
                  Kontrollera skräpposten om du inte hittar
                  bekräftelsemailet.
                </li>
                <li className="flex items-start gap-2">
                  <Info className="h-4 w-4 mt-0.5" />
                  Du kan svara på bekräftelsemailet om du vill ändra något.
                  Avbokning senast 24 timmar innan är inget problem.
                </li>
              </ul>
              <Separator />
              <p className="text-sm text-foreground/80">
                Fast pris för komplett flyttstädning enligt vår checklista.
                Fönsterputs och städmaterial ingår. Priset i bekräftelsen
                visas efter RUT-avdrag och förutsätter att du har
                RUT-utrymme kvar. Eventuella tillägg godkänns alltid av dig
                i förväg.
              </p>
              <p className="text-sm text-foreground/80">
                Fönsterputs ingår och du har 14 dagars
                besiktningsgaranti på flyttstädning.
              </p>
            </CardContent>
          </Card>

          <Alert className="rounded-2xl">
            <AlertTitle>Behöver du hjälp?</AlertTitle>
            <AlertDescription className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <span>Vårt team svarar vanligtvis inom några timmar.</span>
              <div className="flex gap-2">
                <a
                  href="mailto:info@swediana.se"
                  className="inline-flex items-center rounded-full bg-secondary px-4 py-2 text-sm font-medium text-secondary-foreground hover:bg-secondary/80"
                >
                  <Mail className="h-4 w-4 mr-2" /> Mejla oss
                </a>
                <a
                  href="tel:+46108085625"
                  className="inline-flex items-center rounded-full bg-secondary px-4 py-2 text-sm font-medium text-secondary-foreground hover:bg-secondary/80"
                >
                  <Phone className="h-4 w-4 mr-2" /> Ring 010-808 56 25
                </a>
              </div>
            </AlertDescription>
          </Alert>
        </div>

        <div className="min-h-[40vh]" />
      </div>
    </div>
  );
}
