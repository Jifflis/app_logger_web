"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { AppLogger } from "@/lib/app-logger";

let lastViewedPath: string | undefined;
let launchLogged = false;

function safeText(value: string, fallback: string) {
  const normalized = value.replace(/\s+/g, " ").trim();
  return (normalized || fallback).slice(0, 100);
}

function linkDetails(anchor: HTMLAnchorElement) {
  let url: URL;
  try {
    url = new URL(anchor.href, window.location.origin);
  } catch {
    return {};
  }
  if (url.protocol === "mailto:") return { label: "Email support" };
  if (url.protocol === "tel:") return { label: "Call support" };
  if (url.hostname === "wa.me") return { label: "Contact support on WhatsApp" };
  if (url.protocol !== "https:" && url.protocol !== "http:") return {};

  return {
    destination: url.origin === window.location.origin
      ? url.pathname
      : `${url.origin}${url.pathname}`,
  };
}

function actionTag(label: string) {
  const slug = label.toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, "");
  return `web_${slug || "control"}`;
}

export default function WebsiteTelemetry() {
  const pathname = usePathname();

  useEffect(() => {
    if (!launchLogged) {
      launchLogged = true;
      void AppLogger.info("Website launched", "lifecycle");
    }
  }, []);

  useEffect(() => {
    if (lastViewedPath === pathname) return;
    lastViewedPath = pathname;
    void AppLogger.info(`Page viewed: ${pathname}`, "page_view");
  }, [pathname]);

  useEffect(() => {
    const onActivate = (event: MouseEvent) => {
      if (event.type === "auxclick" && event.button !== 1) return;
      if (!(event.target instanceof Element)) return;
      const control = event.target.closest<HTMLElement>("a[href], button, summary");
      if (!control) return;

      if (
        control instanceof HTMLButtonElement &&
        (control.disabled || (control.type === "submit" && control.form))
      ) return;

      const link = control instanceof HTMLAnchorElement ? linkDetails(control) : {};
      const label = safeText(
        link.label || control.getAttribute("aria-label") || control.textContent || "",
        control instanceof HTMLAnchorElement ? "link" : "button",
      );
      const destination = link.destination ? ` → ${link.destination}` : "";
      const tag = control.dataset.logAction ?? actionTag(label);
      void AppLogger.info(`Clicked ${label}${destination}`, tag);
    };

    const onSubmit = (event: SubmitEvent) => {
      if (!(event.target instanceof HTMLFormElement)) return;
      const label = safeText(
        event.target.getAttribute("aria-label") || event.submitter?.textContent || "",
        "form",
      );
      const tag = event.target.dataset.logAction ?? actionTag(`submit ${label}`);
      void AppLogger.info(`Submitted ${label}`, tag);
    };

    const onError = (event: ErrorEvent) => {
      void AppLogger.error(
        `Browser error: ${safeText(event.message, "Unknown error")}`,
        "client_error",
      );
    };

    const onUnhandledRejection = (event: PromiseRejectionEvent) => {
      const reason =
        event.reason instanceof Error
          ? event.reason.message
          : String(event.reason || "Unknown rejection");
      void AppLogger.error(
        `Unhandled promise rejection: ${safeText(reason, "Unknown rejection")}`,
        "client_error",
      );
    };

    document.addEventListener("click", onActivate, true);
    document.addEventListener("auxclick", onActivate, true);
    document.addEventListener("submit", onSubmit, true);
    window.addEventListener("error", onError);
    window.addEventListener("unhandledrejection", onUnhandledRejection);
    return () => {
      document.removeEventListener("click", onActivate, true);
      document.removeEventListener("auxclick", onActivate, true);
      document.removeEventListener("submit", onSubmit, true);
      window.removeEventListener("error", onError);
      window.removeEventListener("unhandledrejection", onUnhandledRejection);
    };
  }, []);

  return null;
}
