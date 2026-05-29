"use client";

import { useState } from "react";
import Button from "@/components/ui/Button";

export default function AccountPage() {
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState<string | null>(null);

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    // Placeholder: replace with real auth integration
    setMessage(`Signed in as ${identifier}`);
  }

  return (
    <div className="min-h-screen bg-[#f6f3ef] py-16">
      <div className="mx-auto max-w-md rounded-2xl bg-white px-8 py-10 shadow-lg">
        <h1 className="text-2xl font-black uppercase tracking-[-0.04em]">Sign in</h1>
        <p className="mt-2 text-sm text-zinc-600">Enter your username or email and password to continue.</p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <label className="block">
            <span className="text-sm font-medium text-zinc-700">Username or Email</span>
            <input
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
              required
              className="mt-2 w-full rounded-lg border border-zinc-200 bg-white px-4 py-3 text-sm outline-none"
              placeholder="you@example.com or username"
            />
          </label>

          <label className="block">
            <span className="text-sm font-medium text-zinc-700">Password</span>
            <input
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              type="password"
              className="mt-2 w-full rounded-lg border border-zinc-200 bg-white px-4 py-3 text-sm outline-none"
              placeholder="Your password"
            />
          </label>

          <div className="flex items-center justify-between gap-3">
            <Button type="submit" className="flex-1" variant="primary">
              Sign in
            </Button>
            <Button href="/" variant="ghost">
              Back
            </Button>
          </div>

          {message ? <p className="mt-2 text-sm text-green-600">{message}</p> : null}
        </form>
      </div>
    </div>
  );
}
