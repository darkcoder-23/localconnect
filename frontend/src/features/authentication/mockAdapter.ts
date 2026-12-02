import {
  changeEmailSchema,
  loginSchema,
  onboardingSchema,
  registerSchema,
  requestResetSchema,
  resetPasswordSchema,
  socialSignupSchema,
  verificationCodeSchema,
} from "./schemas";
import {
  DEMO_EMAIL_OTP,
  DEMO_PASSWORD_RESET_CODE,
  type AuthService,
} from "./service";
import type {
  AccountRole,
  AuthAccount,
  AuthErrorCode,
  AuthResult,
  AuthSession,
  BrokerProfile,
  OnboardingInput,
  OnboardingProfile,
  ProfessionalProfile,
  SocialProvider,
} from "./types";

const SIMULATED_LATENCY_MS = 350;
const EMAIL_CODE_TTL_MS = 10 * 60 * 1000;
const RESET_CODE_TTL_MS = 15 * 60 * 1000;
const RESEND_COOLDOWN_MS = 30 * 1000;

interface AccountRecord {
  account: AuthAccount;
}

interface TimedCode {
  code: string;
  expiresAt: number;
  sentAt: number;
}

const accountsById = new Map<string, AccountRecord>();
const accountIdByEmail = new Map<string, string>();
const passwordsByAccountId = new Map<string, string>();
const emailCodesByAccountId = new Map<string, TimedCode>();
const resetCodesByEmail = new Map<string, TimedCode>();
const accountIdBySocialIdentity = new Map<string, string>();
let activeSession: AuthSession | null = null;

const delay = () =>
  new Promise<void>((resolve) => setTimeout(resolve, SIMULATED_LATENCY_MS));

const success = <T>(data: T): AuthResult<T> => ({ ok: true, data });

const failure = <T>(
  code: AuthErrorCode,
  message: string,
): AuthResult<T> => ({ ok: false, error: { code, message } });

function validationFailure<T>(message: string): AuthResult<T> {
  return failure("validation", message);
}

function issueMessage(result: { error: { issues: Array<{ message: string }> } }) {
  return result.error.issues[0]?.message ?? "Check the submitted information.";
}

function getAccount(accountId: string | undefined) {
  return accountId ? accountsById.get(accountId)?.account : undefined;
}

function activate(account: AuthAccount): AuthSession {
  activeSession = { account, createdAt: Date.now() };
  return activeSession;
}

function currentAccount(): AuthAccount | undefined {
  return getAccount(activeSession?.account.id);
}

function makeAccount({
  name,
  email,
  role,
  authMethod,
  mobileE164,
  termsAcceptedAt,
}: {
  name: string;
  email: string;
  role: AccountRole;
  authMethod: AuthAccount["authMethod"];
  mobileE164?: string;
  termsAcceptedAt: string;
}): AuthAccount {
  return {
    id: crypto.randomUUID(),
    name,
    email,
    role,
    accountStatus: "pending_email",
    emailVerified: false,
    mobileE164,
    mobileVerified: false,
    identityStatus: "unverified",
    profileStatus: role === "customer" ? null : "draft",
    profile: null,
    authMethod,
    termsAcceptedAt,
  };
}

function storeAccount(account: AuthAccount) {
  accountsById.set(account.id, { account });
  accountIdByEmail.set(account.email, account.id);
}

function createVerification(account: AuthAccount, sentAt = Date.now()): TimedCode {
  const record = {
    code: DEMO_EMAIL_OTP,
    expiresAt: Date.now() + EMAIL_CODE_TTL_MS,
    sentAt,
  };
  emailCodesByAccountId.set(account.id, record);
  return record;
}

function sessionOrFailure():
  | { account: AuthAccount; result?: never }
  | {
      account?: never;
      result: { ok: false; error: { code: AuthErrorCode; message: string } };
    } {
  const account = currentAccount();
  if (!account) {
    return {
      result: {
        ok: false,
        error: { code: "not_authenticated", message: "Sign in to continue." },
      },
    };
  }
  return { account };
}

function registrationResult(account: AuthAccount) {
  createVerification(account);
  return {
    session: activate(account),
    demoCode: DEMO_EMAIL_OTP,
  };
}

function roleProfileStatus(role: AccountRole) {
  return role === "customer" ? null : "draft";
}

export const mockAuthAdapter: AuthService = {
  async register(input) {
    await delay();
    const parsed = registerSchema.safeParse(input);
    if (!parsed.success) {
      return validationFailure(issueMessage(parsed));
    }

    const values = parsed.data;
    if (accountIdByEmail.has(values.email)) {
      return failure(
        "email_exists",
        "An account already uses this email. Sign in with its original method.",
      );
    }

    const account = makeAccount({
      name: values.name,
      email: values.email,
      role: values.role,
      authMethod: "password",
      mobileE164: values.mobile,
      termsAcceptedAt: new Date().toISOString(),
    });
    storeAccount(account);
    passwordsByAccountId.set(account.id, values.password);
    return success(registrationResult(account));
  },

  async login(input) {
    await delay();
    const parsed = loginSchema.safeParse(input);
    if (!parsed.success) {
      return validationFailure(issueMessage(parsed));
    }

    const accountId = accountIdByEmail.get(parsed.data.email);
    const account = getAccount(accountId);
    if (!account || passwordsByAccountId.get(account.id) !== parsed.data.password) {
      return failure("invalid_credentials", "Email or password is incorrect.");
    }
    if (account.accountStatus === "suspended" || account.accountStatus === "deactivated") {
      return failure("account_unavailable", "This account cannot sign in right now.");
    }

    return success(activate(account));
  },

  async verifyEmail(code) {
    await delay();
    const parsed = verificationCodeSchema.safeParse({ code });
    if (!parsed.success) {
      return validationFailure(issueMessage(parsed));
    }

    const state = sessionOrFailure();
    if (!state.account) {
      return state.result;
    }
    const account = state.account;
    if (account.emailVerified) {
      return success(activate(account));
    }

    const verification = emailCodesByAccountId.get(account.id);
    if (!verification || verification.code !== parsed.data.code) {
      return failure("invalid_code", "That verification code is not valid.");
    }
    if (verification.expiresAt < Date.now()) {
      return failure("expired_code", "That code has expired. Request a new one.");
    }

    account.emailVerified = true;
    account.accountStatus = "active";
    emailCodesByAccountId.delete(account.id);
    return success(activate(account));
  },

  async resendEmail() {
    await delay();
    const state = sessionOrFailure();
    if (!state.account) {
      return state.result;
    }
    const account = state.account;
    if (account.emailVerified || account.accountStatus !== "pending_email") {
      return failure("no_pending_verification", "This account does not need email verification.");
    }

    const previous = emailCodesByAccountId.get(account.id);
    const remaining = previous
      ? RESEND_COOLDOWN_MS - (Date.now() - previous.sentAt)
      : 0;
    if (remaining > 0) {
      return failure("cooldown", `Wait ${Math.ceil(remaining / 1000)} seconds before resending.`);
    }

    const code = createVerification(account);
    return success({
      session: activate(account),
      demoCode: code.code,
      expiresAt: code.expiresAt,
    });
  },

  async changePendingEmail(email) {
    await delay();
    const parsed = changeEmailSchema.safeParse({ email });
    if (!parsed.success) {
      return validationFailure(issueMessage(parsed));
    }
    const state = sessionOrFailure();
    if (!state.account) {
      return state.result;
    }
    const account = state.account;
    if (account.emailVerified || account.accountStatus !== "pending_email") {
      return failure("no_pending_verification", "This email address can no longer be changed.");
    }
    const nextEmail = parsed.data.email;
    const existingId = accountIdByEmail.get(nextEmail);
    if (existingId && existingId !== account.id) {
      return failure("email_exists", "Another account already uses this email.");
    }

    accountIdByEmail.delete(account.email);
    account.email = nextEmail;
    accountIdByEmail.set(nextEmail, account.id);
    const code = createVerification(account, Date.now() - RESEND_COOLDOWN_MS);
    return success({
      session: activate(account),
      demoCode: code.code,
      expiresAt: code.expiresAt,
    });
  },

  async requestReset(email) {
    await delay();
    const parsed = requestResetSchema.safeParse({ email });
    if (!parsed.success) {
      return validationFailure(issueMessage(parsed));
    }

    const accountId = accountIdByEmail.get(parsed.data.email);
    const account = getAccount(accountId);
    if (account && account.accountStatus !== "deactivated") {
      resetCodesByEmail.set(parsed.data.email, {
        code: DEMO_PASSWORD_RESET_CODE,
        expiresAt: Date.now() + RESET_CODE_TTL_MS,
        sentAt: Date.now(),
      });
    }

    return success({
      message: "If an account exists for that email, reset instructions are ready.",
      demoCode: DEMO_PASSWORD_RESET_CODE,
    });
  },

  async resetPassword(input) {
    await delay();
    const parsed = resetPasswordSchema.safeParse(input);
    if (!parsed.success) {
      return validationFailure(issueMessage(parsed));
    }

    const { email, code, password } = parsed.data;
    const reset = resetCodesByEmail.get(email);
    if (!reset || reset.code !== code) {
      return failure("invalid_code", "The email or reset code is not valid.");
    }
    if (reset.expiresAt < Date.now()) {
      resetCodesByEmail.delete(email);
      return failure("expired_code", "That reset code has expired. Request another one.");
    }
    const account = getAccount(accountIdByEmail.get(email));
    if (!account || account.accountStatus === "deactivated") {
      return failure("invalid_code", "The email or reset code is not valid.");
    }

    passwordsByAccountId.set(account.id, password);
    resetCodesByEmail.delete(email);
    return success(undefined);
  },

  async getSession() {
    await delay();
    if (!activeSession) {
      return success(null);
    }
    const account = getAccount(activeSession.account.id);
    if (!account || account.accountStatus === "deactivated") {
      activeSession = null;
      return success(null);
    }
    return success(activate(account));
  },

  async logout() {
    await delay();
    activeSession = null;
    return success(undefined);
  },

  async startSocialLogin(provider: SocialProvider) {
    await delay();
    const providerUserId = `${provider}:localconnect-demo-user`;
    const accountId = accountIdBySocialIdentity.get(providerUserId);
    const account = getAccount(accountId);
    if (account) {
      if (account.accountStatus === "suspended" || account.accountStatus === "deactivated") {
        return failure("account_unavailable", "This account cannot sign in right now.");
      }
      return success({ kind: "login", session: activate(account) });
    }
    return success({
      kind: "signup",
      draft: { provider, providerUserId },
    });
  },

  async completeSocialSignup(input) {
    await delay();
    const parsed = socialSignupSchema.safeParse(input);
    if (!parsed.success) {
      return validationFailure(issueMessage(parsed));
    }
    const values = parsed.data;
    if (accountIdBySocialIdentity.has(values.providerUserId)) {
      return failure(
        "social_account_exists",
        "This demo social account already exists. Use its sign-in button instead.",
      );
    }
    if (accountIdByEmail.has(values.email)) {
      return failure(
        "email_exists",
        "An account already uses this email. Sign in with its original method; accounts are not automatically linked.",
      );
    }

    const account = makeAccount({
      name: values.name,
      email: values.email,
      role: values.role,
      authMethod: values.provider,
      termsAcceptedAt: new Date().toISOString(),
    });
    storeAccount(account);
    accountIdBySocialIdentity.set(values.providerUserId, account.id);
    return success(registrationResult(account));
  },

  async selectRole(role) {
    await delay();
    const state = sessionOrFailure();
    if (!state.account) {
      return state.result;
    }
    state.account.role = role;
    state.account.profileStatus = roleProfileStatus(role);
    state.account.profile = null;
    return success(activate(state.account));
  },

  async submitOnboarding(input: OnboardingInput) {
    await delay();
    const parsed = onboardingSchema.safeParse(input);
    if (!parsed.success) {
      return validationFailure(issueMessage(parsed));
    }
    const state = sessionOrFailure();
    if (!state.account) {
      return state.result;
    }
    const account = state.account;
    if (account.accountStatus !== "active" || !account.emailVerified) {
      return failure("account_unavailable", "Verify your email before submitting a profile.");
    }
    if (account.role !== parsed.data.role) {
      return failure("role_mismatch", "This profile does not match your selected account type.");
    }

    let profile: OnboardingProfile;
    if (parsed.data.role === "professional") {
      const { mobile, role, ...fields } = parsed.data;
      profile = {
        ...fields,
        role,
        mobileE164: mobile,
      } satisfies ProfessionalProfile;
    } else {
      const { mobile, role, ...fields } = parsed.data;
      profile = {
        ...fields,
        role,
        mobileE164: mobile,
      } satisfies BrokerProfile;
    }

    account.name = profile.fullName;
    account.mobileE164 = profile.mobileE164;
    account.mobileVerified = false;
    account.identityStatus = "unverified";
    account.profile = profile;
    account.profileStatus = "pending_review";
    return success(activate(account));
  },
};
