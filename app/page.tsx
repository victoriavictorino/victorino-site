import Link from "next/link";

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="container">
          <p className="hero-kicker">Recuperação de Crédito · São Paulo</p>
          <h1>Crédito em atraso não precisa virar prejuízo definitivo.</h1>
          <p className="hero-sub">
            Advocacia dedicada a credores: cobrança extrajudicial estruturada,
            execução judicial e investigação patrimonial, com método e
            transparência em cada etapa.
          </p>
          <div className="hero-actions">
            <Link href="/contato" className="btn btn-primary">
              Entrar em contato
            </Link>
            <Link href="/atuacao" className="btn btn-ghost">
              Como atuamos
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <p className="section-kicker">Frentes de atuação</p>
          <h2>Três frentes, um objetivo: transformar título em resultado.</h2>
          <div className="pillars">
            <div className="pillar">
              <div className="pillar-num">I</div>
              <h3>Cobrança extrajudicial estruturada</h3>
              <p>
                Notificação formal, protesto, negativação e negociação com força
                executiva. A via mais rápida, conduzida com critério técnico e
                registro de cada passo.
              </p>
            </div>
            <div className="pillar">
              <div className="pillar-num">II</div>
              <h3>Execução judicial</h3>
              <p>
                Execução de títulos e ações monitórias com uso completo das
                ferramentas de constrição patrimonial disponíveis no processo
                civil brasileiro.
              </p>
            </div>
            <div className="pillar">
              <div className="pillar-num">III</div>
              <h3>Investigação patrimonial</h3>
              <p>
                Análise prévia de bens e sinais de solvência do devedor,
                incidentes de desconsideração da personalidade jurídica e
                medidas contra blindagem patrimonial.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <p className="section-kicker">Método</p>
          <h2>Antes de cobrar, avaliamos se vale a pena cobrar.</h2>
          <p className="section-lead">
            Nem todo crédito em atraso justifica uma ação. Por isso o trabalho
            começa com uma análise honesta de recuperabilidade — e segue com
            transparência até o fim.
          </p>
          <div className="method-list">
            <div className="method-item">
              <div className="method-step">01</div>
              <div>
                <h3>Análise de recuperabilidade</h3>
                <p>
                  Cada devedor é avaliado individualmente: patrimônio
                  localizável, histórico processual e sinais de solvência. O
                  resultado é uma classificação clara do que merece ação e do
                  que não merece o seu investimento.
                </p>
              </div>
            </div>
            <div className="method-item">
              <div className="method-step">02</div>
              <div>
                <h3>Estratégia por caso</h3>
                <p>
                  Via extrajudicial ou judicial, medida típica ou atípica — a
                  rota é definida pelo perfil do devedor e pelo custo-benefício
                  de cada medida, não por fórmula pronta.
                </p>
              </div>
            </div>
            <div className="method-item">
              <div className="method-step">03</div>
              <div>
                <h3>Execução com acompanhamento</h3>
                <p>
                  Relatórios periódicos sobre cada caso: o que foi feito, o que
                  entrou e quais são os próximos passos. O cliente sabe, a
                  qualquer momento, onde o processo está.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section dark">
        <div className="container">
          <p className="section-kicker">Credenciais</p>
          <h2>Formação e atuação técnica</h2>
          <div className="cred-grid">
            <div className="cred">
              <div className="cred-title">OAB/SP 500.495</div>
              <div className="cred-sub">Victoria Di Crisci Victorino</div>
            </div>
            <div className="cred">
              <div className="cred-title">
                Pós-graduada em Direito Processual Civil
              </div>
              <div className="cred-sub">
                Faculdade de Direito da USP · AASP — 2025
              </div>
            </div>
            <div className="cred">
              <div className="cred-title">
                Comissão Especial de Direito Bancário da OAB/SP
              </div>
              <div className="cred-sub">Membra efetiva</div>
            </div>
            <div className="cred">
              <div className="cred-title">
                Comissão Especial de Direito Civil da OAB/SP
              </div>
              <div className="cred-sub">Membra efetiva</div>
            </div>
            <div className="cred">
              <div className="cred-title">
                Autora publicada — Selo Arcadas (USP)
              </div>
              <div className="cred-sub">
                Incidente de desconsideração da personalidade jurídica — 2025
              </div>
            </div>
            <div className="cred">
              <div className="cred-title">
                Trabalho premiado — Universidade Presbiteriana Mackenzie
              </div>
              <div className="cred-sub">
                Medidas executivas atípicas: apreensão de passaporte, bloqueio
                de CNH e cancelamento de cartões — 2023
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <p className="section-kicker">Outras áreas</p>
          <h2>Atuação complementar em direito privado</h2>
          <div className="areas-row">
            <div className="area-min">
              <h3>Contencioso cível</h3>
              <p>
                Disputas contratuais, responsabilidade civil e demandas
                empresariais em geral.
              </p>
            </div>
            <div className="area-min">
              <h3>Direito de família</h3>
              <p>
                Divórcio, partilha de bens, pensão e planejamento familiar,
                conduzidos com discrição.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <h2>Vamos conversar sobre o seu caso?</h2>
          <p className="section-lead">
            Escreva relatando a situação. Retornaremos para uma conversa
            inicial de avaliação.
          </p>
          <div className="hero-actions">
            <Link href="/contato" className="btn btn-primary">
              Entrar em contato
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
