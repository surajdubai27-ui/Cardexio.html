/**
 * Optional Firebase Integration Inspection Helper
 *
 * Per CARDEXIO security rules:
 * - Zero Firebase credentials, project IDs, API keys, or collection names are invented here.
 * - This module inspects ONLY server-side environment variables to report whether an
 *   existing Firebase project has been connected.
 * - Never expose private service-account keys to client components.
 */

export interface FirebaseIntegrationStatus {
  configured: boolean;
  projectIdPresent: boolean;
  clientConfigPresent: boolean;
  mode: "postgresql_only" | "firebase_env_detected";
  note: string;
}

export function getFirebaseIntegrationStatus(): FirebaseIntegrationStatus {
  const projectIdPresent = Boolean(
    process.env.FIREBASE_PROJECT_ID || process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID
  );
  const clientConfigPresent = Boolean(
    process.env.NEXT_PUBLIC_FIREBASE_API_KEY &&
      process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN &&
      process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID
  );
  const configured = projectIdPresent && clientConfigPresent;

  return {
    configured,
    projectIdPresent,
    clientConfigPresent,
    mode: configured ? "firebase_env_detected" : "postgresql_only",
    note: configured
      ? "Firebase environment variables detected. Configure collection mappings in src/lib/firebase-config.ts after verifying your existing Firestore schema."
      : "No Firebase configuration detected in this environment. Public website configuration is stored securely in PostgreSQL, and course code redemption must be completed inside the CARDEXIO Android app.",
  };
}
