import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Proceso",
  robots: { index: false, follow: true },
};

export default function ProcesoPage() {
  return (
    <main>
      <section className="section">
        <div className="container">
          <span className="eyebrow">
            Método
          </span>

          <h1
            style={{
              marginTop: "24px",
              fontSize: "clamp(3rem, 7vw, 6rem)",
              lineHeight: 0.95,
            }}
          >
            Proceso
          </h1>
        </div>
      </section>
    </main>
  );
}