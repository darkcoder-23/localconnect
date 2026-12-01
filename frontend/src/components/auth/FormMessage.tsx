import type { ReactNode } from "react";

export default function FormMessage({
  children,
  success = false,
}: {
  children: ReactNode;
  success?: boolean;
}) {
  return (
    <p
      role={success ? "status" : "alert"}
      className={`rounded-md px-3 py-2 text-sm ${
        success ? "bg-green-50 text-green-800" : "bg-red-50 text-red-700"
      }`}
    >
      {children}
    </p>
  );
}
