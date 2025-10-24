"use client";

import React from "react";
import Link from "next/link";
import { getCachedUsername } from "@/lib/api";
import { getUserByUsername, type UserDTO } from "@/services/user";
import { useRouter } from "next/navigation";


export default function DashboardPage() {
  const [open, setOpen] = React.useState(false);
  const [user, setUser] = React.useState<UserDTO | null>(null);
  const [loading, setLoading] = React.useState(true);
  const [err, setErr] = React.useState<string | null>(null);
  const router = useRouter();

  React.useEffect(() => {
    (async () => {
      try {
        const uname = getCachedUsername();
        if (!uname){
          throw router.push("/login");
          //throw new Error("Kullanıcı bulunamadı. Lütfen yeniden giriş yapın.");
        } 
        const u = await getUserByUsername(uname);
        setUser(u);
      } catch (e: any) {
        setErr(e?.message || "Kullanıcı bilgisi alınamadı");
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const displayName =
    user?.username ||
    [user?.firstName, user?.lastName].filter(Boolean).join(" ") ||
    "—";

  return (
    <div className="min-h-screen w-full bg-slate-900 text-white">
      {/* Üst Çubuk (Mobile Menü Butonu) */}
      <header className="lg:hidden sticky top-0 z-30 flex items-center justify-between px-4 py-3 bg-slate-900/80 backdrop-blur border-b border-slate-800">
        <button
          onClick={() => setOpen((v) => !v)}
          aria-label="Menüyü aç/kapat"
          className="rounded-lg border border-slate-700 px-3 py-2 text-sm hover:bg-slate-800 active:scale-[.98] transition"
        >
          ☰ Menü
        </button>
        <span className="text-sm text-slate-300">Dashboard — {displayName}</span>
      </header>

      <div className="relative">
        {/* Sidebar */}
        <aside
          className={[
            "fixed inset-y-0 left-0 z-40 w-72 bg-slate-950/90 backdrop-blur border-r border-slate-800",
            "transform transition-transform duration-200",
            open ? "translate-x-0" : "-translate-x-full",
            "lg:translate-x-0",
          ].join(" ")}
        >
          <div className="h-16 flex items-center gap-2 px-4 border-b border-slate-800">
            <div className="size-9 rounded-xl bg-slate-800 grid place-items-center text-lg">🧩</div>
            <div className="leading-tight">
              <p className="text-sm text-slate-400">Developer Space</p>
              <p className="text-base font-semibold">Dashboard</p>
            </div>
          </div>

          <nav className="px-3 py-4 space-y-1">
            <SidebarLink label="Genel Bakış" icon="🏠" active />
            <SidebarLink label="Projelerim" icon="📁" />
            <SidebarLink label="Görevler" icon="✅" />
            <SidebarLink label="Mesajlar" icon="✉️" />
            <SidebarLink label="Topluluk" icon="🌐" />
            <SidebarLink label="Ayarlar" icon="⚙️" bottom />
          </nav>
        </aside>

        {/* Overlay */}
        {open && (
          <div
            className="fixed inset-0 z-30 bg-black/50 lg:hidden"
            onClick={() => setOpen(false)}
            aria-hidden="true"
          />
        )}

        {/* İçerik */}
        <main className="lg:pl-72">
          <div className="p-6">
            {/* Banner */}
            <section className="bg-slate-800 rounded-xl p-6 mb-6 relative">
              {loading ? (
                <p className="text-slate-300 text-sm">Kullanıcı yükleniyor…</p>
              ) : err ? (
                <p className="text-red-400 text-sm">{err}</p>
              ) : (
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <div className="h-16 w-16 rounded-full bg-slate-600 flex items-center justify-center text-2xl font-bold">
                      {(displayName && displayName[0]?.toUpperCase()) || "🧠"}
                    </div>
                    <div>
                      <p className="text-xs text-slate-400">
                        Türkiye / Kocaeli
                      </p>
                      <h2 className="text-xl font-semibold">{displayName}</h2>
                      <p className="text-xs text-slate-400 mt-1">
                        42 ekosisteminde öğrenci / geliştirici. Algoritma, Next.js, Spring Boot.
                      </p>
                      <div className="mt-2 grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs text-slate-300">
                        <div>
                          <span className="text-slate-400">E-posta:</span>{" "}
                          {user?.email || "—"}
                        </div>
                        <div>
                          <span className="text-slate-400">Rol:</span>{" "}
                          {user?.role || "USER"}
                        </div>
                        <div>
                          <span className="text-slate-400">Kayıt:</span>{" "}
                          {user?.createdAt
                            ? new Date(user.createdAt).toLocaleDateString()
                            : "—"}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 self-start sm:self-auto">
                    <Link
                      href="/settings/profile"
                      className="inline-flex items-center gap-2 rounded-lg border border-slate-600 px-4 py-2 text-sm hover:bg-slate-700 transition"
                    >
                      ✏️ Profili Düzenle
                    </Link>
                    <Link
                      href="/profile"
                      className="inline-flex items-center gap-2 rounded-lg bg-purple-600 px-4 py-2 text-sm font-semibold hover:bg-purple-500 transition"
                    >
                      👤 Profili Gör
                    </Link>
                  </div>

                  <div className="absolute top-4 right-4 hidden sm:block bg-purple-600 text-white px-4 py-1 rounded-full text-sm font-semibold">
                    SILVER II
                  </div>
                </div>
              )}
            </section>

            {/* … diğer kartların burada … */}
          </div>
        </main>
      </div>
    </div>
  );
}

/* Link bileşeni */
function SidebarLink({
  label,
  icon,
  active = false,
  bottom = false,
}: {
  label: string;
  icon: string;
  active?: boolean;
  bottom?: boolean;
}) {
  return (
    <a
      href="#"
      className={[
        "flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition",
        active ? "bg-slate-800 text-white" : "text-slate-300 hover:bg-slate-800 hover:text-white",
        bottom ? "mt-6" : "",
      ].join(" ")}
    >
      <span className="text-base">{icon}</span>
      <span className="truncate">{label}</span>
    </a>
  );
}
