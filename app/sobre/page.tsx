import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Sobre",
  description:
    "Victoria Di Crisci Victorino — OAB/SP 500.495. Pós-graduada em Direito Processual Civil pela USP, com atuação em contencioso estratégico de recuperação de crédito no setor financeiro.",
};

export default function Sobre() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <p className="hero-kicker">Sobre</p>
          <h1>Victoria Di Crisci Victorino</h1>
        </div>
      </section>

      <section className="section">
        <div className="container prose">
          <p>
            Advogada (OAB/SP 500.495) com atuação em contencioso cível
            estratégico no setor financeiro, dedicada à recuperação de crédito:
            execuções cíveis, falências e recuperações judiciais, incidentes de
            desconsideração da personalidade jurídica, ações paulianas e
            medidas executivas atípicas.
          </p>
          <p>
            Sua experiência inclui a gestão de carteiras processuais de
            instituição financeira e a construção de teses de alta
            complexidade em casos de insolvência e execução — um repertório
            técnico que aplica, hoje, à defesa de credores de todos os portes.
          </p>

          <h2>Formação</h2>
          <ul>
            <li>
              Pós-graduação em Direito Processual Civil — Faculdade de Direito
              da Universidade de São Paulo (USP/AASP), 2025
            </li>
            <li>
              Graduação em Direito — Universidade Presbiteriana Mackenzie, 2023
            </li>
          </ul>

          <h2>Atuação institucional e acadêmica</h2>
          <ul>
            <li>
              Membra efetiva da Comissão Especial de Direito Bancário da OAB/SP
            </li>
            <li>
              Membra efetiva da Comissão Especial de Direito Civil da OAB/SP
            </li>
            <li>
              Autora do artigo &ldquo;O procedimento do Incidente da
              Desconsideração da Personalidade Jurídica&rdquo;, publicado na
              obra coletiva <em>Temas Contemporâneos de Processo Civil</em>{" "}
              (Selo Arcadas — USP, 2025)
            </li>
            <li>
              Autora de trabalho de conclusão premiado como melhor da
              Universidade Presbiteriana Mackenzie (2023), sobre medidas
              executivas atípicas: apreensão de passaporte, bloqueio de CNH e
              cancelamento de cartões de crédito
            </li>
          </ul>

          <div className="hero-actions" style={{ marginTop: 48 }}>
            <Link href="/contato" className="btn btn-primary">
              Entrar em contato
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
