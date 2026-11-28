"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, AlertCircle } from "lucide-react";
import { cn, parseGitHubUsername } from "@/lib/utils";

export interface UsernameInputProps {
  initialValue?: string;
  placeholder?: string;
  buttonLabel?: string;
  onValidSubmit?: (username: string) => void;
  className?: string;
  inputId?: string;
}

export function UsernameInput({
  initialValue = "",
  placeholder = "torvalds or username",
  buttonLabel = "Analyze my profile",
  onValidSubmit,
  className,
  inputId = "github-username-input",
}: UsernameInputProps) {
  const router = useRouter();
  const [value, setValue] = useState(initialValue);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = parseGitHubUsername(value);
    if (!parsed.valid) {
      setError(parsed.error || "Invalid GitHub username.");
      return;
    }
    setError(null);
    if (onValidSubmit) {
      onValidSubmit(parsed.username);
    } else {
      router.push(`/analyze/${encodeURIComponent(parsed.username)}`);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className={cn("w-full max-w-2xl", className)}
      noValidate
    >
      <div
        className={cn(
          "h-16 bg-surface-container-lowest rounded-full shadow-md flex items-center pl-5 sm:pl-6 pr-2 gap-space-sm border transition-all",
          error
            ? "border-error ring-2 ring-error/20"
            : "border-border-ivory focus-within:border-primary focus-within:ring-2 focus-within:ring-secondary-container"
        )}
      >
        <span className="font-code-md sm:font-code-lg text-code-md sm:text-code-lg text-outline shrink-0 select-none">
          github.com/
        </span>
        <input
          id={inputId}
          type="text"
          value={value}
          onChange={(e) => {
            setValue(e.target.value);
            if (error) setError(null);
          }}
          placeholder={placeholder}
          aria-label="GitHub username or profile URL"
          aria-invalid={Boolean(error)}
          className="font-code-md sm:font-code-lg text-code-md sm:text-code-lg text-primary bg-transparent outline-none w-full min-w-0 placeholder:text-outline"
        />
        <button
          type="submit"
          className="bg-primary text-surface rounded-full px-4 sm:px-6 py-3 font-label-md text-[12px] sm:text-label-md uppercase inline-flex items-center gap-2 hover:bg-secondary-container hover:text-primary transition-colors shrink-0 cursor-pointer group"
        >
          <span className="hidden sm:inline">{buttonLabel}</span>
          <span className="sm:hidden">Analyze</span>
          <ArrowRight className="w-4 h-4 text-secondary-container group-hover:text-primary transition-colors" />
        </button>
      </div>
      {error && (
        <div
          role="alert"
          className="mt-2.5 flex items-center gap-1.5 px-4 font-code-sm text-code-sm text-error"
        >
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}
    </form>
  );
}
