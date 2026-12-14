import posthog from "posthog-js";

// L'email saisi pour télécharger un workflow, gardé par DownloadButton.
export const SAVED_EMAIL_KEY = "n8n-workflow-email";

// Relie les visites de la personne, passées comme à venir, à son email.
// Business Studio lit la propriété `email` de la personne dans PostHog pour
// rattacher ses visites et ses clics au contact du CRM.
export function identifyVisitor(email: string) {
  const normalized = email.trim().toLowerCase();
  if (!normalized || !posthog.__loaded) return;
  if (posthog.get_distinct_id() === normalized) return;

  posthog.identify(normalized, { email: normalized });
}

// Un visiteur qui a déjà laissé son email sur ce navigateur est reconnu dès
// son retour, sans attendre qu'il le saisisse à nouveau.
export function identifySavedVisitor() {
  const saved = window.localStorage.getItem(SAVED_EMAIL_KEY);
  if (saved) identifyVisitor(saved);
}
