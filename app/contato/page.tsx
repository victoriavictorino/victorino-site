import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contato",
  description:
    "Entre em contato com Victoria Victorino — Advocacia. Recuperação de crédito, contencioso cível e direito de família. São Paulo/SP.",
};

export default function Contato() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <p className="hero-kicker">Contato</p>
          <h1>Relate a sua situação</h1>
        </div>
      </section>

      <section className="section">
        <div className="container contact-grid">
          <div className="contact-info">
            <p>
              Descreva o caso com o que você tiver em mãos — valores, documentos
              e histórico de cobrança. Retornaremos para uma conversa inicial de
              avaliação.
            </p>
            <div className="contact-lines">
              <div className="contact-line">
                <div className="label">E-mail</div>
                <div className="value">contato@victorino.adv.br</div>
              </div>
              <div className="contact-line">
                <div className="label">Localização</div>
                <div className="value">São Paulo/SP · atendimento remoto</div>
              </div>
              <div className="contact-line">
                <div className="label">Registro</div>
                <div className="value">OAB/SP 500.495</div>
              </div>
            </div>
          </div>
          <ContactForm />
        </div>
      </section>
    </>
  );
}
