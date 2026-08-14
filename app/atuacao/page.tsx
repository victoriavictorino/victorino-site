import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Atuação — Recuperação de Crédito",
  description:
    "Cobrança extrajudicial estruturada, execução judicial e investigação patrimonial para empresas e credores em São Paulo. Contencioso cível e direito de família.",
};

export default function Atuacao() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <p className="hero-kicker">Atuação</p>
          <h1>Recuperação de crédito para empresas e credores</h1>
        </div>
      </section>

      <section className="section">
        <div className="container prose">
          <p>
            Empresas que vendem a prazo convivem com um problema silencioso: o
            crédito que envelhece na carteira até ser tratado como perda. Em
            muitos casos, porém, há caminho jurídico para reverter esse
            cenário — desde que a cobrança seja conduzida com método, no
            momento certo e contra o devedor certo.
          </p>

          <h2>Cobrança extrajudicial estruturada</h2>
          <p>
            A primeira etapa raramente precisa ser o processo. Notificação
            extrajudicial formal, protesto de títulos em cartório, negativação
            e negociação assistida resolvem parte relevante dos casos em
            semanas — com custo reduzido. Quando há acordo, ele é formalizado
            com força de título executivo, para que o descumprimento tenha
            consequência imediata.
          </p>

          <h2>Execução judicial</h2>
          <p>
            Quando a via amigável se esgota, a atuação passa ao Judiciário:
            execução de títulos executivos, ações monitórias e cumprimento de
            sentença, com utilização completa dos sistemas de constrição
            patrimonial — bloqueio de ativos financeiros, restrição de
            veículos, penhora de bens e de faturamento — e, nos casos que o
            justificam, medidas executivas atípicas admitidas pelo art. 139,
            IV, do Código de Processo Civil.
          </p>

          <h2>Investigação patrimonial e desconsideração</h2>
          <p>
            Devedores que se organizam para não pagar exigem resposta técnica:
            análise de vínculos societários, incidentes de desconsideração da
            personalidade jurídica, ações pauliana e revocatória para
            recomposição de patrimônio esvaziado. É atuação minuciosa, de
            construção probatória — e costuma ser a diferença entre um crédito
            irrecuperável e um crédito recebido.
          </p>

          <h2>Análise prévia de recuperabilidade</h2>
          <p>
            Todo caso começa por uma avaliação honesta: existe patrimônio?
            Existe caminho? Qual o custo estimado da persecução? Casos sem
            perspectiva razoável são devolvidos com parecer — o cliente não
            investe onde não há retorno provável.
          </p>

          <h2>Atuação complementar</h2>
          <ul>
            <li>
              <strong>Contencioso cível:</strong> disputas contratuais,
              responsabilidade civil e demandas empresariais.
            </li>
            <li>
              <strong>Direito de família:</strong> divórcio, partilha, pensão e
              planejamento familiar.
            </li>
          </ul>

          <div className="hero-actions" style={{ marginTop: 48 }}>
            <Link href="/contato" className="btn btn-primary">
              Relatar um caso
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
