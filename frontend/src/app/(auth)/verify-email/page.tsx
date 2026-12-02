import { Suspense } from "react";
import VerifyEmailForm from "@/components/auth/VerifyEmailForm";
import AuthPageFallback from "@/components/auth/AuthPageFallback";
import { getSafeReturnPath } from "@/features/authentication/returnPath";

type VerifyEmailPageProps = {
  searchParams: Promise<{ returnTo?: string | string[] }>;
};

export default function VerifyEmailPage({ searchParams }: VerifyEmailPageProps) {
  return (
    <Suspense fallback={<AuthPageFallback />}>
      <VerifyEmailPageContent searchParams={searchParams} />
    </Suspense>
  );
}

async function VerifyEmailPageContent({ searchParams }: VerifyEmailPageProps) {
  const params = await searchParams;
  const returnTo =
    typeof params.returnTo === "string" ? getSafeReturnPath(params.returnTo) : null;
  return <VerifyEmailForm returnTo={returnTo} />;
}
