"use client";
import React, { useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";

export default function ResetPassword() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const token = searchParams.get("token");

  const [loading, setLoading] = useState(true);
  const [valid, setValid] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [success, setSuccess] = useState(false);

  // Token doğrulama
  useEffect(() => {
    if (!token) {
      setErrorMsg("Token bulunamadı.");
      setLoading(false);
      return;
    }

    const validateToken = async () => {
      try {
        const res = await fetch("http://localhost:8080/api/v1/auth/validate-reset-token", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ token }),
        });

        if (!res.ok) throw new Error("Token doğrulama başarısız.");

        const data = await res.json();
        if (data.valid) {
          setValid(true);
        } else {
          setErrorMsg(data.message || "Token geçersiz veya süresi dolmuş.");
        }
      } catch (err: any) {
        console.error(err);
        setErrorMsg(err.message || "Token doğrulama sırasında hata oluştu.");
      } finally {
        setLoading(false);
      }
    };

    validateToken();
  }, [token]);

  // Şifre sıfırlama submit
  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (!newPassword || !confirmPassword) {
      setErrorMsg("Lütfen tüm alanları doldurun.");
      return;
    }

    if (newPassword !== confirmPassword) {
      setErrorMsg("Şifreler eşleşmiyor.");
      return;
    }

    try {
      const res = await fetch("http://localhost:8080/api/v1/auth/reset-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token, newPassword, confirmPassword }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.message || "Şifre sıfırlama başarısız.");
      }

      setSuccess(true);
    } catch (err: any) {
      console.error(err);
      setErrorMsg(err.message || "Şifre sıfırlama sırasında hata oluştu.");
    }
  };

  return (
    <div className="min-h-screen w-full bg-gradient-to-b from-slate-900 to-slate-950 text-slate-100 flex flex-col">
      {/* Header */}
      <header className="px-4 sm:px-6 py-4">
        <div className="flex items-center gap-2">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-white text-slate-900 font-mono text-sm">{`</>`}</span>
          <span className="font-semibold tracking-tight">DevGuild</span>
        </div>
      </header>

      <div className="flex-1 flex items-center justify-center px-4">
        <main className="mx-auto w-full max-w-md">
          <div className="rounded-2xl border border-slate-800 bg-slate-900/60 backdrop-blur p-6 sm:p-8 shadow-sm">
            {loading ? (
              <p className="text-center">Yükleniyor...</p>
            ) : valid ? (
              success ? (
                <div className="text-center text-green-400 space-y-2">
                  <p>Şifren başarıyla değiştirildi!</p>
                  <Link href="/login" className="underline hover:no-underline">
                    Giriş yap
                  </Link>
                </div>
              ) : (
                <form className="space-y-4" onSubmit={onSubmit}>
                  <h1 className="text-2xl font-semibold text-center">Yeni Şifre Belirle</h1>

                  <input
                    type="password"
                    placeholder="Yeni şifrenizi girin"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    className="w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-slate-100 outline-none focus:border-slate-500"
                    required
                  />
                  <input
                    type="password"
                    placeholder="Şifreyi tekrar girin"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-slate-100 outline-none focus:border-slate-500"
                    required
                  />

                  {errorMsg && <p className="text-red-400 text-sm">{errorMsg}</p>}

                  <button
                    type="submit"
                    className="w-full bg-white text-slate-900 py-2.5 rounded-lg font-medium hover:opacity-90 active:opacity-100"
                  >
                    Şifreyi Sıfırla
                  </button>
                </form>
              )
            ) : (
              <div className="text-center text-red-400 space-y-2">
                <p>{errorMsg || "Mailin süresi geçmiş veya token geçersiz."}</p>
                <Link href="/forgot-password" className="underline hover:no-underline">
                  Şifre sıfırlama isteği oluştur
                </Link>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
