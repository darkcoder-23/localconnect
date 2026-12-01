import { authSessionSchema } from "./schemas";
import { DEMO_VERIFICATION_CODE, type AuthService } from "./service";
import type { AuthAccount, AuthSession } from "./types";

const SESSION_KEY = "localconnect.demo-auth-session";
let recoveryEmail: string | null = null;
const listeners = new Set<() => void>();

export interface AuthSnapshot {
  session: AuthSession | null;
  isReady: boolean;
  initializationError: string | null;
}

const serverSnapshot: AuthSnapshot = {
  session: null,
  isReady: false,
  initializationError: null,
};
let clientSnapshot: AuthSnapshot | null = null;

function getSnapshot(): AuthSnapshot {
  if (!clientSnapshot) {
    try {
      clientSnapshot = {
        session: readSession(),
        isReady: true,
        initializationError: null,
      };
    } catch (error) {
      clientSnapshot = {
        session: null,
        isReady: true,
        initializationError:
          error instanceof Error ? error.message : "Could not load the saved demo session.",
      };
    }
  }
  return clientSnapshot;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function publish(session: AuthSession | null) {
  clientSnapshot = { session, isReady: true, initializationError: null };
  for (const listener of listeners) {
    listener();
  }
}

export const authStore = {
  subscribe,
  getSnapshot,
  getServerSnapshot: () => serverSnapshot,
};

function readSession(): AuthSession | null {
  const serialized = window.localStorage.getItem(SESSION_KEY);
  if (!serialized) {
    return null;
  }

  let value: unknown;
  try {
    value = JSON.parse(serialized);
  } catch {
    window.localStorage.removeItem(SESSION_KEY);
    return null;
  }

  const result = authSessionSchema.safeParse(value);
  if (!result.success) {
    window.localStorage.removeItem(SESSION_KEY);
    return null;
  }

  return result.data;
}

function saveSession(session: AuthSession): AuthSession {
  window.localStorage.setItem(SESSION_KEY, JSON.stringify(session));
  publish(session);
  return session;
}

function requireSession(): AuthSession {
  const session = readSession();
  if (!session) {
    throw new Error("Please sign in to continue.");
  }
  return session;
}

function createAccount(
  fullName: string,
  email: string,
  phone: string,
  emailVerified: boolean,
): AuthAccount {
  return {
    id: crypto.randomUUID(),
    fullName,
    email,
    phone,
    role: null,
    emailVerified,
    onboardingComplete: false,
  };
}

export const mockAuthAdapter: AuthService = {
  getSession() {
    return readSession();
  },

  register(input, role) {
    const account = createAccount(input.fullName, input.email, input.phone, false);
    account.role = role;
    return saveSession({ token: `demo-${account.id}`, account });
  },

  signIn({ email }) {
    const existing = readSession();
    if (existing?.account.email.toLowerCase() === email.toLowerCase()) {
      return existing;
    }

    const account = createAccount(
      email.split("@")[0] || "LocalConnect user",
      email,
      "",
      true,
    );
    return saveSession({ token: `demo-${account.id}`, account });
  },

  verifyEmail(code) {
    if (code !== DEMO_VERIFICATION_CODE) {
      throw new Error("That code is not valid. Try the demo code shown below.");
    }
    const session = requireSession();
    return saveSession({
      ...session,
      account: { ...session.account, emailVerified: true },
    });
  },

  requestPasswordReset(email) {
    recoveryEmail = email.toLowerCase();
  },

  resetPassword(email, code) {
    if (code !== DEMO_VERIFICATION_CODE || recoveryEmail !== email.toLowerCase()) {
      throw new Error("The email or demo reset code is not valid.");
    }
    recoveryEmail = null;
  },

  setRole(role) {
    const session = requireSession();
    return saveSession({
      ...session,
      account: { ...session.account, role },
    });
  },

  completeOnboarding(profile) {
    const session = requireSession();
    if (!session.account.emailVerified || !session.account.role) {
      throw new Error("Verify your email and choose an account type first.");
    }
    return saveSession({
      ...session,
      account: {
        ...session.account,
        onboardingComplete: true,
        profile,
      },
    });
  },

  signOut() {
    window.localStorage.removeItem(SESSION_KEY);
    publish(null);
  },
};
