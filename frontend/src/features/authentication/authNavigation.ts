import { getSafeReturnPath } from "./returnPath";
import type { AccountRole, AuthAccount, AuthResult, AuthSession } from "./types";

type SelectRole = (role: AccountRole) => Promise<AuthResult<AuthSession>>;
interface AuthRouter {
  push(href: string): void;
}

export async function continueAfterAuthentication({
  account,
  intent,
  returnTo,
  selectRole,
  router,
}: {
  account: AuthAccount;
  intent: AccountRole | null;
  returnTo: string | null;
  selectRole: SelectRole;
  router: AuthRouter;
}) {
  let activeAccount = account;
  if (intent && intent !== "customer" && account.role === "customer") {
    const selectedRole = await selectRole(intent);
    if (!selectedRole.ok) {
      return selectedRole;
    }
    activeAccount = selectedRole.data.account;
  }

  if (!activeAccount.emailVerified || activeAccount.accountStatus === "pending_email") {
    router.push("/verify-email");
    return null;
  }

  if (
    activeAccount.role !== "customer" &&
    (activeAccount.profileStatus === "draft" || activeAccount.profileStatus === "rejected")
  ) {
    router.push(
      activeAccount.role === "professional"
        ? "/onboarding/provider"
        : "/onboarding/broker",
    );
    return;
  }

  const safeReturnTo = getSafeReturnPath(returnTo);
  router.push(
    safeReturnTo ??
      (activeAccount.role === "professional"
        ? "/dashboard/professional"
        : activeAccount.role === "broker"
          ? "/dashboard/broker"
          : "/dashboard/customer"),
  );
  return null;
}
