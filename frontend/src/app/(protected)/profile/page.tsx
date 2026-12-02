"use client";

import { useAuth } from "@/hooks/useAuth";

export default function ProfilePage() {
  const { account } = useAuth();
  if (!account) return null;

  return (
    <main className="mx-auto min-h-[65vh] w-full max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold text-[#142B4A]">Profile</h1>
      <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 sm:p-7">
        <dl className="grid gap-5 sm:grid-cols-2">
          <ProfileItem label="Name" value={account.name} />
          <ProfileItem label="Email" value={account.email} />
          <ProfileItem label="Email status" value={account.emailVerified ? "Verified" : "Unverified"} />
          <ProfileItem
            label="Mobile"
            value={
              account.mobileE164
                ? `${account.mobileE164} (unverified)`
                : "Not provided"
            }
          />
          <ProfileItem label="Identity status" value={account.identityStatus} />
          <ProfileItem label="Account status" value={account.accountStatus} />
          {account.profileStatus && <ProfileItem label="Profile status" value={account.profileStatus} />}
        </dl>
        <p className="mt-6 text-sm text-slate-600">
          This demo does not perform mobile or identity verification.
        </p>
      </section>
    </main>
  );
}

function ProfileItem({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-sm font-semibold text-slate-500">{label}</dt>
      <dd className="mt-1 break-words text-[#142B4A]">{value.replaceAll("_", " ")}</dd>
    </div>
  );
}
