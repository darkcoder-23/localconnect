import type { ReactNode } from "react";

export default function FormStatus({
  children,
  kind,
}: {
  children: ReactNode;
  kind: "error" | "success" | "info";
}) {
  const styles = {
    error: "bg-red-50 text-red-800",
    success: "bg-green-50 text-green-800",
    info: "bg-blue-50 text-blue-900",
  };

  return (
    <p
      role={kind === "error" ? "alert" : "status"}
      aria-live={kind === "error" ? "assertive" : "polite"}
      className={`rounded-lg px-3 py-2.5 text-sm ${styles[kind]}`}
    >
      {children}
    </p>
  );
}
