export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="wordmark">
          <span className="wordmark-name">Victoria Victorino</span>
          <span className="wordmark-sub">Advocacia</span>
        </div>
        <div>
          Victoria Di Crisci Victorino — OAB/SP 500.495
          <br />
          São Paulo/SP · contato@victorino.adv.br
        </div>
        <div className="footer-legal">
          © {new Date().getFullYear()} Victoria Victorino — Advocacia. Conteúdo de
          caráter exclusivamente informativo, em conformidade com o Código de Ética e
          Disciplina da OAB e o Provimento nº 205/2021 do Conselho Federal da OAB. Este
          site não constitui oferta de serviços, promessa de resultado ou consulta
          jurídica.
        </div>
      </div>
    </footer>
  );
}
