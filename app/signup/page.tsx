"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function SignupMinimal() {
  const router = useRouter();
  // const apiBase = process.env.NEXT_PUBLIC_API_URL;

  const [form, setForm] = useState({
    email: "",
    username: "",
    firstName: "",
    lastName: "",
    phoneNumber: "",
    role: "USER",
    password: "",
    confirm: "",
  });

  const [showPass, setShowPass] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [agree, setAgree] = useState(false);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const [ok, setOk] = useState<string | null>(null);

  function onChange<K extends keyof typeof form>(k: K, v: (typeof form)[K]) {
    setForm((s) => ({ ...s, [k]: v }));
  }

  function validate() {
    if (!form.email || !form.username || !form.firstName || !form.lastName || !form.phoneNumber) {
      return "Email, kullanıcı adı, ad, soyad ve telefon zorunludur.";
    }
    if (form.password.length < 8) return "Şifre en az 8 karakter olmalı.";
    if (!/[A-Za-z]/.test(form.password) || !/\d/.test(form.password))
      return "Şifre en az bir harf ve bir rakam içermelidir.";
    if (form.password !== form.confirm) return "Şifreler eşleşmiyor.";
    if (!agree) return "Şartları kabul etmelisiniz.";
    return null;
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErr(null);
    setOk(null);

    const v = validate();
    if (v) return setErr(v);
    // if (!apiBase) return setErr("NEXT_PUBLIC_API_URL tanımlı değil.");

    setLoading(true);
    try {
      const payload = {
        username: form.username.trim(),
        email: form.email.trim(),
        password: form.password,
        firstName: form.firstName.trim(),
        lastName: form.lastName.trim(),
        phoneNumber: form.phoneNumber.trim(),
        role: "USER", // backend USER/ADMIN doğrulamasını yine backend tarafında yap
      };

      console.log("REGISTER PAYLOAD", payload);
      const res = await fetch("http://localhost:8080/api/v1/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const txt = await res.text();
      console.log("REGISTER RESPONSE", res.status, txt);

      const data = await safeJson(res);
      if (!res.ok) {
        const msg =
          (data && (data.message || data.error || data.detail)) || `Kayıt başarısız (HTTP ${res.status}).`;
        setErr(typeof msg === "string" ? msg : "Kayıt başarısız.");
      } else {
        setOk("Kayıt başarılı! Giriş sayfasına yönlendiriliyorsun…");
        setTimeout(() => router.push("/login"), 600);
      }
    } catch (e: any) {
      setErr(e?.message || "Beklenmeyen bir hata oluştu.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen w-full bg-gradient-to-b from-slate-900 to-slate-950 text-slate-100 flex flex-col">
      {/* Top-left logo */}
      <header className="px-4 sm:px-6 py-4">
        <div className="flex items-center gap-2">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-white text-slate-900 font-mono text-sm">{`</>`}</span>
          <span className="font-semibold tracking-tight">DevGuild</span>
        </div>
      </header>

      <div className="flex-1 flex items-center justify-center px-4">
        <main className="mx-auto w-full max-w-md">
          <div className="rounded-2xl border border-slate-800 bg-slate-900/60 backdrop-blur p-6 sm:p-8 shadow-sm">
            <div className="mb-6 text-center">
              <h1 className="text-2xl font-semibold tracking-tight">Kayıt ol</h1>
              <p className="mt-1 text-sm text-slate-400 font-mono">developer space</p>
            </div>

            {err && (
              <div className="mb-4 rounded-lg border border-red-800 bg-red-900/30 px-3 py-2 text-sm text-red-200">
                {err}
              </div>
            )}
            {ok && (
              <div className="mb-4 rounded-lg border border-emerald-800 bg-emerald-900/30 px-3 py-2 text-sm text-emerald-200">
                {ok}
              </div>
            )}

            <form className="space-y-4" onSubmit={onSubmit}>
              {/* Email */}
              <Field label="Email" htmlFor="email">
                <div className="relative">
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    placeholder="ornek@gmail.com"
                    value={form.email}
                    onChange={(e) => onChange("email", e.target.value)}
                    className="w-full rounded-lg border border-slate-700 bg-slate-900 text-slate-100 px-3 py-2 pr-10 outline-none focus:border-slate-500"
                  />
                  <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400">
                    <MailIcon className="h-5 w-5" />
                  </span>
                </div>
              </Field>

              {/* Kullanıcı adı */}
              <Field label="Kullanıcı adı" htmlFor="username">
                <input
                  id="username"
                  name="username"
                  type="text"
                  required
                  placeholder="Kullanıcı Adı"
                  value={form.username}
                  onChange={(e) => onChange("username", e.target.value)}
                  className="w-full rounded-lg border border-slate-700 bg-slate-900 text-slate-100 px-3 py-2 outline-none focus:border-slate-500"
                />
              </Field>

              {/* Ad / Soyad */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <Field label="Ad" htmlFor="firstName">
                  <input
                    id="firstName"
                    name="firstName"
                    type="text"
                    required
                    placeholder="Ad"
                    value={form.firstName}
                    onChange={(e) => onChange("firstName", e.target.value)}
                    className="w-full rounded-lg border border-slate-700 bg-slate-900 text-slate-100 px-3 py-2 outline-none focus:border-slate-500"
                  />
                </Field>
                <Field label="Soyad" htmlFor="lastName">
                  <input
                    id="lastName"
                    name="lastName"
                    type="text"
                    required
                    placeholder="Soyad"
                    value={form.lastName}
                    onChange={(e) => onChange("lastName", e.target.value)}
                    className="w-full rounded-lg border border-slate-700 bg-slate-900 text-slate-100 px-3 py-2 outline-none focus:border-slate-500"
                  />
                </Field>
              </div>

              {/* Telefon */}
              <Field label="Telefon" htmlFor="phoneNumber">
                <div className="flex items-center">
                  <span className="px-3 py-2 rounded-l-lg border border-slate-700 bg-slate-800 text-slate-300 select-none">
                    +90
                  </span>
                  <input
                    id="phoneNumber"
                    name="phoneNumber"
                    type="tel"
                    required
                    placeholder="5xx xxx xx xx"
                    value={form.phoneNumber.replace("+90", "")}
                    onChange={(e) => {
                      const digits = e.target.value.replace(/\D/g, "");
                      onChange("phoneNumber", `+90${digits}`);
                    }}
                    maxLength={10}
                    className="w-full rounded-r-lg border border-l-0 border-slate-700 bg-slate-900 text-slate-100 px-3 py-2 outline-none focus:border-slate-500"
                  />
                </div>
              </Field>


              {/* Şifre */}
              <Field label="Şifre" htmlFor="password">
                <div className="relative">
                  <input
                    id="password"
                    name="password"
                    type={showPass ? "text" : "password"}
                    required
                    placeholder="••••••••"
                    value={form.password}
                    onChange={(e) => onChange("password", e.target.value)}
                    className="w-full rounded-lg border border-slate-700 bg-slate-900 text-slate-100 px-3 py-2 pr-10 outline-none focus:border-slate-500"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPass(!showPass)}
                    aria-label={showPass ? "Hide password" : "Show password"}
                    className="absolute right-1.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-slate-400 hover:bg-slate-800"
                  >
                    {showPass ? <EyeOffIcon className="h-5 w-5" /> : <EyeIcon className="h-5 w-5" />}
                  </button>
                </div>
              </Field>

              {/* Şifre (tekrar) */}
              <Field label="Şifre (tekrar)" htmlFor="confirm">
                <div className="relative">
                  <input
                    id="confirm"
                    name="confirm"
                    type={showConfirm ? "text" : "password"}
                    required
                    placeholder="••••••••"
                    value={form.confirm}
                    onChange={(e) => onChange("confirm", e.target.value)}
                    className="w-full rounded-lg border border-slate-700 bg-slate-900 text-slate-100 px-3 py-2 pr-10 outline-none focus:border-slate-500"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirm(!showConfirm)}
                    aria-label={showConfirm ? "Hide confirm password" : "Show confirm password"}
                    className="absolute right-1.2 top-1/2 -translate-y-1/2 rounded-md p-1 text-slate-400 hover:bg-slate-800"
                  >
                    {showConfirm ? <EyeOffIcon className="h-5 w-5" /> : <EyeIcon className="h-5 w-5" />}
                  </button>
                </div>
              </Field>

              <div className="text-xs text-slate-400 leading-relaxed">
                8+ karakter, bir harf ve bir rakam içermesi önerilir.
              </div>

              {/* Terms */}
              <div className="text-sm">
                <label className="inline-flex items-center gap-2 select-none text-slate-300">
                  <input
                    type="checkbox"
                    className="h-4 w-4 rounded border-slate-600 bg-slate-900"
                    checked={agree}
                    onChange={(e) => setAgree(e.target.checked)}
                    required
                  />
                  <span>
                    <span className="opacity-90">Kabul ediyorum:</span>{" "}
                    <a href="#" className="underline">Kullanım Şartları</a> ve{" "}
                    <a href="#" className="underline">Gizlilik Politikası</a>
                  </span>
                </label>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-lg bg-white text-slate-900 px-4 py-2.5 font-medium hover:opacity-90 active:opacity-100 disabled:opacity-60"
              >
                {loading ? "Kayıt yapılıyor…" : "Kayıt ol"}
              </button>

              {/* Bölücü */}
              <div className="relative">
                <div className="absolute inset-0 flex items-center" aria-hidden="true">
                  <div className="w-full border-t border-slate-800" />
                </div>
                <div className="relative flex justify-center">
                  <span className="bg-slate-900 px-2 text-xs text-slate-400">veya</span>
                </div>
              </div>

              {/* Google ile devam et */}
              <button
                type="button"
                onClick={() => {
                  // if (!apiBase) return setErr("SSO için API adresi yok.");
                  window.location.href = "http://localhost:8080/api/v1/auth/register";
                }}
                className="w-full rounded-lg border border-slate-700 bg-slate-900 text-slate-100 px-4 py-2.5 font-medium hover:bg-slate-800 inline-flex items-center justify-center gap-2"
              >
                <GoogleIcon className="h-5 w-5" />
                Google ile devam et
              </button>
            </form>
          </div>

          <p className="mt-3 mb-20 text-center text-s text-slate-400">
            Zaten hesabın var mı? <Link href="/login" className="underline hover:no-underline">Giriş yap</Link>
          </p>
        </main>
      </div>
    </div>
  );
}

/* ---------- Helpers ---------- */

function Field({ label, htmlFor, children, hint }:{
  label:string; htmlFor:string; children:React.ReactNode; hint?:string;
}) {
  return (
    <div>
      <label htmlFor={htmlFor} className="block text-sm font-medium mb-1">{label}</label>
      {children}
      {hint ? <div className="mt-1 text-xs text-slate-500">{hint}</div> : null}
    </div>
  );
}

async function safeJson(res: Response) {
  try { return await res.json(); } catch { return null; }
}

function MailIcon({ className = "" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={className}>
      <path d="M3 7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7z" />
      <path d="m3 7 9 6 9-6" />
    </svg>
  );
}
function EyeIcon({ className = "" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={className}>
      <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" />
      <circle cx="12" cy="12" r="3.5" />
    </svg>
  );
}
function EyeOffIcon({ className = "" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={className}>
      <path d="M3 3l18 18" />
      <path d="M10.7 5.1C11.1 5.0 11.6 5 12 5c6.5 0 10 7 10 7a18.7 18.7 0 0 1-5.2 5.6M5.4 7.2A18.3 18.3 0 0 0 2 12s3.5 7 10 7c1.7 0 3.2-.4 4.5-1.1" />
      <circle cx="12" cy="12" r="3.5" />
    </svg>
  );
}
function GoogleIcon({ className = "" }) {
  return (
    <svg viewBox="0 0 533.5 544.3" className={className}>
      <path d="M533.5 278.4c0-18.6-1.7-36.6-4.9-54.1H272v102.4h146.9c-6.3 34-25.1 62.8-53.5 82.1v68.1h86.7c50.8-46.7 81.4-115.6 81.4-198.5z" fill="#4285F4"/>
      <path d="M272 544.3c72.9 0 134.1-24.1 178.8-65.4l-86.7-68.1c-24.1 16.2-55 25.6-92.1 25.6-70.8 0-131-47.8-152.5-112.1H31.5v70.4C75.9 490.6 167.5 544.3 272 544.3z" fill="#34A853"/>
      <path d="M119.5 324.3c-10.1-30-10.1-63.6 0-93.7V160.2H31.5c-43.5 86.8-43.5 189.2 0 276l88-70z" fill="#FBBC05"/>
      <path d="M272 106.2c39.7-.6 77.9 14.5 106.9 42.6l79.3-79.3C404.9 24.5 343.3-.1 272 0 167.5 0 75.9 53.7 31.5 160.2l88 70c21.4-64.3 81.6-112.1 152.5-112.1z" fill="#EA4335"/>
    </svg>
  );
}
