"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Cookie, ChevronDown, ChevronUp, Shield } from "lucide-react";

export type ConsentState = {
  necessary: true;
  analytics: boolean;
  advertising: boolean;
  updatedAt: string;
};

const STORAGE_KEY = "swediana-consent";

function getDefaultConsent(): ConsentState {
  return {
    necessary: true,
    analytics: false,
    advertising: false,
    updatedAt: new Date().toISOString(),
  };
}

function readConsent(): ConsentState | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed === "object" && parsed.necessary === true) {
      return {
        necessary: true,
        analytics: Boolean(parsed.analytics),
        advertising: Boolean(parsed.advertising),
        updatedAt: parsed.updatedAt || new Date().toISOString(),
      };
    }
  } catch {
    // ignore corrupt storage
  }
  return null;
}

function saveConsent(consent: ConsentState): void {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(consent));
}

function updateGtagConsent(consent: ConsentState): void {
  if (typeof window === "undefined") return;
  const w = window as any;
  if (typeof w.gtag !== "function") return;
  w.gtag("consent", "update", {
    ad_storage: consent.advertising ? "granted" : "denied",
    ad_user_data: consent.advertising ? "granted" : "denied",
    ad_personalization: consent.advertising ? "granted" : "denied",
    analytics_storage: consent.analytics ? "granted" : "denied",
  });
}

function pushConsentEvent(consent: ConsentState): void {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event: "consent_updated",
    consent_necessary: true,
    consent_analytics: consent.analytics,
    consent_advertising: consent.advertising,
  });
}

function applyConsent(consent: ConsentState): void {
  saveConsent(consent);
  updateGtagConsent(consent);
  pushConsentEvent(consent);
}

export function openCookieConsent(): void {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent("swediana:open-consent"));
}

export default function CookieConsent() {
  const [mounted, setMounted] = React.useState(false);
  const [visible, setVisible] = React.useState(false);
  const [expanded, setExpanded] = React.useState(false);
  const [analytics, setAnalytics] = React.useState(false);
  const [advertising, setAdvertising] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
    const stored = readConsent();
    if (stored) {
      setAnalytics(stored.analytics);
      setAdvertising(stored.advertising);
      setVisible(false);
      // Re-apply on mount in case gtag loaded after the default script.
      updateGtagConsent(stored);
    } else {
      setVisible(true);
    }

    const handler = () => {
      setVisible(true);
      setExpanded(true);
    };
    window.addEventListener("swediana:open-consent", handler);
    return () => window.removeEventListener("swediana:open-consent", handler);
  }, []);

  if (!mounted || !visible) return null;

  const acceptAll = () => {
    const consent: ConsentState = {
      necessary: true,
      analytics: true,
      advertising: true,
      updatedAt: new Date().toISOString(),
    };
    setAnalytics(true);
    setAdvertising(true);
    applyConsent(consent);
    setVisible(false);
  };

  const acceptNecessary = () => {
    const consent: ConsentState = {
      necessary: true,
      analytics: false,
      advertising: false,
      updatedAt: new Date().toISOString(),
    };
    setAnalytics(false);
    setAdvertising(false);
    applyConsent(consent);
    setVisible(false);
  };

  const saveCustom = () => {
    const consent: ConsentState = {
      necessary: true,
      analytics,
      advertising,
      updatedAt: new Date().toISOString(),
    };
    applyConsent(consent);
    setVisible(false);
  };

  return (
    <div
      role="dialog"
      aria-modal="false"
      aria-label="Cookie-inställningar"
      className="fixed bottom-0 left-0 right-0 z-[100] p-2 sm:p-4 md:bottom-6 md:right-6 md:left-auto md:w-[420px] md:p-0"
    >
      <Card className="shadow-2xl border border-border/60 bg-white/95 backdrop-blur-md rounded-2xl">
        <CardHeader className="pb-1 sm:pb-3">
          <CardTitle className="flex items-center gap-2 text-lg font-semibold text-[#3f3f3f]">
            <Cookie className="h-5 w-5 text-[#007a7b]" />
            Vi värdesätter din integritet
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2 sm:space-y-4">
          <p className="hidden sm:block text-sm text-[#3f3f3f]/90 leading-relaxed">
            Vi använder cookies och liknande tekniker för att webbplatsen ska
            fungera samt, med ditt samtycke, för statistik och marknadsföring.
            Läs mer i vår{" "}
            <a
              href="/integritetspolicy"
              className="font-medium text-[#007a7b] hover:text-[#0c8a84] underline underline-offset-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#007a7b] rounded"
            >
              integritetspolicy
            </a>
            .
          </p>

          <div className="flex flex-col sm:flex-row gap-2">
            <Button
              onClick={acceptAll}
              className="flex-1 bg-[#007a7b] hover:bg-[#0c8a84] text-white rounded-full font-semibold"
            >
              Acceptera alla
            </Button>
            <Button
              onClick={acceptNecessary}
              variant="outline"
              className="flex-1 border-[#007a7b] text-[#007a7b] hover:bg-[#007a7b]/5 rounded-full font-semibold"
            >
              Nödvändiga endast
            </Button>
          </div>

          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            className="flex items-center justify-center gap-1 text-sm font-medium text-[#3f3f3f]/80 hover:text-[#007a7b] transition-colors w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#007a7b] rounded"
            aria-expanded={expanded}
          >
            {expanded ? (
              <>
                Dölj inställningar <ChevronUp className="h-4 w-4" />
              </>
            ) : (
              <>
                Anpassa inställningar <ChevronDown className="h-4 w-4" />
              </>
            )}
          </button>

          {expanded && (
            <div className="space-y-4 pt-2 border-t border-border/60">
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 font-medium text-[#3f3f3f]">
                      <Shield className="h-4 w-4 text-[#007a7b]" />
                      Nödvändiga
                    </div>
                    <p className="text-xs text-[#3f3f3f]/70 mt-1">
                      Krävs för att webbplatsen ska fungera. Kan inte stängas
                      av.
                    </p>
                  </div>
                  <span className="text-xs font-semibold text-[#007a7b] whitespace-nowrap">
                    alltid aktiv
                  </span>
                </div>

                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1">
                    <div className="font-medium text-[#3f3f3f]">
                      Statistik och analys
                    </div>
                    <p className="text-xs text-[#3f3f3f]/70 mt-1">
                      Hjälper oss att förbättra webbplatsen.
                    </p>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={analytics}
                    onClick={() => setAnalytics((v) => !v)}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#007a7b] ${
                      analytics ? "bg-[#007a7b]" : "bg-gray-300"
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                        analytics ? "translate-x-6" : "translate-x-1"
                      }`}
                    />
                  </button>
                </div>

                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1">
                    <div className="font-medium text-[#3f3f3f]">
                      Marknadsföring
                    </div>
                    <p className="text-xs text-[#3f3f3f]/70 mt-1">
                      Används för annonsering och remarketing.
                    </p>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={advertising}
                    onClick={() => setAdvertising((v) => !v)}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#007a7b] ${
                      advertising ? "bg-[#007a7b]" : "bg-gray-300"
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                        advertising ? "translate-x-6" : "translate-x-1"
                      }`}
                    />
                  </button>
                </div>
              </div>

              <Button
                onClick={saveCustom}
                className="w-full bg-[#007a7b] hover:bg-[#0c8a84] text-white rounded-full font-semibold"
              >
                Spara inställningar
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
