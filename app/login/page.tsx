"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

type LoginResponse = {
  token: string;
  type: "Bearer" | string;
  id: number;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  role: string;
};

export default function Page() {
  const router = useRouter();

  const [showPassword, setShowPassword] = useState(false);
  const [usernameOrEmail, setUsernameOrEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const res = await fetch("http://localhost:8080/api/v1/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ usernameOrEmail, password }),
      });

      if (!res.ok) {
        const msg = await res.text();
        throw new Error(msg || "Giriş başarısız. Bilgileri kontrol edin.");
      }
      const store = remember ? localStorage : sessionStorage;

      const data: LoginResponse = await res.json();

      // Token saklama (client-only): remember seçimine göre
      if (remember) {
        localStorage.setItem("token", data.token);
        store.setItem("auth:token", data.token);
        store.setItem("auth:username", data.username);
      } else {
        sessionStorage.setItem("token", data.token);
      }

      // İsteğe bağlı: temel kullanıcı bilgisi
      store.setItem("token", data.token);
      sessionStorage.setItem(
        "auth_user",
        JSON.stringify({
          id: data.id,
          username: data.username,
          email: data.email,
          firstName: data.firstName,
          lastName: data.lastName,
          role: data.role,
          type: data.type,
        })
      );

      router.push("/dashboard");
    } catch (err: any) {
      setError(err?.message ?? "Beklenmeyen bir hata oluştu.");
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

      {/* Centered form */}
      <div className="flex-1 flex items-center justify-center px-4">
        <main className="mx-auto w-full max-w-md">
          <div className="rounded-2xl border border-slate-800 bg-slate-900/60 backdrop-blur p-6 sm:p-8 shadow-sm">
            <div className="mb-6 text-center">
              <h1 className="text-2xl font-semibold tracking-tight">Giriş yap</h1>
              <p className="mt-1 text-sm text-slate-400 font-mono">developer space</p>
            </div>

            <form className="space-y-4" onSubmit={handleSubmit}>
              <div>
                <label htmlFor="usernameOrEmail" className="block text-sm font-medium mb-1">
                  Email
                </label>
                <div className="relative">
                  <input
                    id="usernameOrEmail"
                    type="text"
                    required
                    placeholder="ornek@gmail.com"
                    value={usernameOrEmail}
                    onChange={(e) => setUsernameOrEmail(e.target.value)}
                    className="w-full rounded-lg border border-slate-700 bg-slate-900 text-slate-100 px-3 py-2 pr-10 outline-none focus:border-slate-500"
                  />
                  <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400">
                    <MailIcon className="h-5 w-5" />
                  </span>
                </div>
              </div>

              <div>
                <label htmlFor="password" className="block text-sm font-medium mb-1">Şifre</label>
                <div className="relative">
                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    required
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full rounded-lg border border-slate-700 bg-slate-900 text-slate-100 px-3 py-2 pr-10 outline-none focus:border-slate-500"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((s) => !s)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="absolute right-1.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-slate-400 hover:bg-slate-800"
                  >
                    {showPassword ? <EyeOffIcon className="h-5 w-5" /> : <EyeIcon className="h-5 w-5" />}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between text-sm">
                <label className="inline-flex items-center gap-2 select-none text-slate-300">
                  <input
                    type="checkbox"
                    checked={remember}
                    onChange={(e) => setRemember(e.target.checked)}
                    className="h-4 w-4 rounded border-slate-600 bg-slate-900"
                  />
                  Beni hatırla
                </label>
                <Link href="/forgot-password" className="text-slate-300 hover:underline">
                  Şifremi unuttum
                </Link>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-lg bg-white text-slate-900 px-4 py-2.5 font-medium hover:opacity-90 active:opacity-100"
              >
                {loading ? "Giriş yapılıyor..." : "Giriş yap"}
              </button>

              {error && <p className="text-red-400 text-sm text-center mt-2">{error}</p>}

              <div className="relative my-4">
                <div className="absolute inset-0 flex items-center" aria-hidden="true">
                  <div className="w-full border-t border-slate-800" />
                </div>
                <div className="relative flex justify-center">
                  <span className="bg-slate-900 px-2 text-xs text-slate-400">veya</span>
                </div>
              </div>

              <div className="flex items-center justify-center gap-4 mt-4">
  {/* Google */}
  <button
    type="button"
    className="flex items-center justify-center gap-2 w-40 h-12 rounded-lg border border-slate-700 bg-slate-900 px-4 py-2.5 font-medium text-slate-100 hover:bg-slate-800 transition"
    onClick={() => alert('Google OAuth henüz bağlanmadı.')}
  >
    <img
      src="https://www.svgrepo.com/show/475656/google-color.svg"
      alt="Google logo"
      className="w-5 h-5"
    />
    GOOGLE
  </button>

  {/* GitHub */}
  <button
    type="button"
    className="flex items-center justify-center gap-2 w-40 h-12 rounded-lg border border-slate-700 bg-slate-900 px-4 py-2.5 font-medium text-slate-100 hover:bg-slate-800 transition"
    onClick={() => alert('GitHub OAuth henüz bağlanmadı.')}
  >
    <img
      src="https://www.svgrepo.com/show/475654/github-color.svg"
      alt="GitHub logo"
      className="w-5 h-5"
    />
    GITHUB
  </button>
</div>

            </form>
          </div>

          <p className="mt-6 text-center text-xs text-slate-400">
            Hesabın yok mu?{" "}
            <Link href="/signup" className="underline hover:no-underline">
              Kayıt ol
            </Link>
          </p>
        </main>
      </div>
    </div>
  );
}


/* -------- SVG ICONS -------- */
function MailIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={className}>
      <path d="M3 7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7z" />
      <path d="m3 7 9 6 9-6" />
    </svg>
  );
}

function EyeIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={className}>
      <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" />
      <circle cx="12" cy="12" r="3.5" />
    </svg>
  );
}

function EyeOffIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={className}>
      <path d="M3 3l18 18" />
      <path d="M10.7 5.1C11.1 5.0 11.6 5 12 5c6.5 0 10 7 10 7a18.7 18.7 0 0 1-5.2 5.6M5.4 7.2A18.3 18.3 0 0 0 2 12s3.5 7 10 7c1.7 0 3.2-.4 4.5-1.1" />
      <circle cx="12" cy="12" r="3.5" />
    </svg>
  );
}

function GoogleIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 533.5 544.3" className={className}>
      <path d="M533.5 278.4c0-18.6-1.7-36.6-4.9-54.1H272v102.4h146.9c-6.3 34-25.1 62.8-53.5 82.1v68.1h86.7c50.8-46.7 81.4-115.6 81.4-198.5z" fill="#4285F4"/>
      <path d="M272 544.3c72.9 0 134.1-24.1 178.8-65.4l-86.7-68.1c-24.1 16.2-55 25.6-92.1 25.6-70.8 0-131-47.8-152.5-112.1H31.5v70.4C75.9 490.6 167.5 544.3 272 544.3z" fill="#34A853"/>
      <path d="M119.5 324.3c-10.1-30-10.1-63.6 0-93.7V160.2H31.5c-43.5 86.8-43.5 189.2 0 276l88-70z" fill="#FBBC05"/>
      <path d="M272 106.2c39.7-.6 77.9 14.5 106.9 42.6l79.3-79.3C404.9 24.5 343.3-.1 272 0 167.5 0 75.9 53.7 31.5 160.2l88 70c21.4-64.3 81.6-112.1 152.5-112.1z" fill="#EA4335"/>
    </svg>
  );
}
