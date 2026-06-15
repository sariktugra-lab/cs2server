"use client";

import { useEffect } from "react";

/**
 * Top-level Error Boundary. Replaces the entire document when the root layout
 * itself throws, so it must render its own <html>/<body>.
 */
export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Global error:", error);
  }, [error]);

  return (
    <html lang="tr">
      <body
        style={{
          margin: 0,
          minHeight: "100dvh",
          display: "grid",
          placeItems: "center",
          background: "#0a0d14",
          color: "#ededed",
          fontFamily: "system-ui, sans-serif",
          textAlign: "center",
          padding: "2rem",
        }}
      >
        <div style={{ maxWidth: 480 }}>
          <h1 style={{ fontSize: "1.75rem", marginBottom: "0.5rem" }}>
            Kritik bir hata oluştu
          </h1>
          <p style={{ color: "#9aa0aa", marginBottom: "1.5rem" }}>
            Uygulama beklenmedik şekilde durdu. Lütfen sayfayı yeniden yükleyin.
          </p>
          <button
            onClick={reset}
            style={{
              padding: "0.6rem 1.4rem",
              borderRadius: "0.6rem",
              border: "none",
              background: "#e8a14a",
              color: "#1a1305",
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            Yeniden Dene
          </button>
        </div>
      </body>
    </html>
  );
}
