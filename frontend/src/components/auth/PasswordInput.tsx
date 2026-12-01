"use client";

import { useState, type InputHTMLAttributes } from "react";

type PasswordInputProps = Omit<InputHTMLAttributes<HTMLInputElement>, "type">;

export default function PasswordInput({
  className = "",
  ...props
}: PasswordInputProps) {
  const [visible, setVisible] = useState(false);

  return (
    <div className="relative">
      <input
        {...props}
        type={visible ? "text" : "password"}
        className={`h-11 w-full rounded-md border border-[#82899B] bg-transparent px-3 pr-16 text-sm text-[#20232B] outline-none transition placeholder:text-[#858995] focus:border-[#0B4299] focus:ring-2 focus:ring-[#0B4299]/15 ${className}`}
      />
      <button
        type="button"
        aria-label={visible ? "Hide password" : "Show password"}
        onClick={() => setVisible((current) => !current)}
        className="absolute inset-y-0 right-3 text-xs font-medium text-[#0B4299]"
      >
        {visible ? "Hide" : "Show"}
      </button>
    </div>
  );
}
