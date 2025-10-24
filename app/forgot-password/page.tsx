"use client";
import React, { useState } from "react";
import Link from "next/link";

export default function ForgotPassword() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg("");
    setLoading(true);

    const form = e.target as HTMLFormElement;
    const email = new FormData(form).get("email");

    try {
      const res = await fetch("http://localhost:8080/api/v1/auth/forgot-password", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email }),
      });

      if (!res.ok) {
        // API 4xx veya 5xx dönüyorsa
        const data = await res.json().catch(() => ({}));
        throw new Error(data.message || "Bir hata oluştu. Lütfen tekrar dene.");
      }

      // Başarılı durum
      setSubmitted(true);
    } catch (err: any) {
      console.error("Forgot password error:", err);
      setErrorMsg(err.message || "Bir hata oluştu. Lütfen tekrar dene.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen w-full bg-gradient-to-b from-slate-900 to-slate-950 text-slate-100 flex flex-col">
      {/* Header */}
      <header className="px-4 sm:px-6 py-4">
        <div className="flex items-center gap-2">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-white text-slate-900 font-mono text-sm">{`</>`}</span>
          <span className="font-semibold tracking-tight">DevGuild</span>
        </div>
      </header>

      {/* Content */}
      <div className="flex-1 flex items-center justify-center px-4">
        <main className="mx-auto w-full max-w-md">
          <div className="rounded-2xl border border-slate-800 bg-slate-900/60 backdrop-blur p-6 sm:p-8 shadow-sm">
            <div className="mb-6 text-center">
              <h1 className="text-2xl font-semibold tracking-tight">Şifreni sıfırla</h1>
              <p className="mt-1 text-sm text-slate-400">
                E-posta adresini gir, sana bir sıfırlama bağlantısı gönderelim.
              </p>
            </div>

            {submitted ? (
              <div className="rounded-lg border border-emerald-700/50 bg-emerald-900/30 p-4 text-sm text-emerald-200">
                <div className="flex items-start gap-3">
                  <CheckIcon className="h-5 w-5 mt-0.5" />
                  <div>
                    <p className="font-medium">
                      Eğer bu e-posta bir hesapla eşleşiyorsa, sıfırlama bağlantısı gönderildi.
                    </p>
                    <p className="opacity-80 mt-1">
                      Lütfen gelen kutunu (ve spam klasörünü) kontrol et.
                    </p>
                  </div>
                </div>
                <div className="mt-4 text-center">
                  <Link href="/login" className="underline hover:no-underline">
                    Girişe dön
                  </Link>
                </div>
              </div>
            ) : (
              <form className="space-y-4" onSubmit={onSubmit}>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium mb-1">
                    Email
                  </label>
                  <div className="relative">
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      placeholder="ornek@gmail.com"
                      className="w-full rounded-lg border border-slate-700 bg-slate-900 text-slate-100 px-3 py-2 pr-10 outline-none focus:border-slate-500"
                    />
                    <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400">
                      <MailIcon className="h-5 w-5" />
                    </span>
                  </div>
                </div>

                {errorMsg && (
                  <p className="text-sm text-red-400 bg-red-950/40 p-2 rounded">{errorMsg}</p>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full rounded-lg bg-white text-slate-900 px-4 py-2.5 font-medium hover:opacity-90 active:opacity-100 disabled:opacity-60"
                >
                  {loading ? "Gönderiliyor..." : "Bağlantı gönder"}
                </button>

                <p className="text-center text-xs text-slate-400">
                  Artık hatırladın mı?{" "}
                  <Link href="/login" className="underline hover:no-underline">
                    Giriş yap
                  </Link>
                </p>
              </form>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}

function MailIcon({ className = "" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      className={className}
    >
      <path d="M3 7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7z" />
      <path d="m3 7 9 6 9-6" />
    </svg>
  );
}

function CheckIcon({ className = "" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      className={className}
    >
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}
