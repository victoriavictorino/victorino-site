import Link from "next/link";

export default function Header() {
  return (
    <header className="header">
      <div className="container header-inner">
        <Link href="/" className="wordmark" aria-label="Victoria Victorino — Advocacia">
          <span className="wordmark-name">Victoria Victorino</span>
          <span className="wordmark-sub">Advocacia</span>
        </Link>
        <nav className="nav" aria-label="Navegação principal">
          <Link href="/atuacao" className="nav-hide-m">
            Atuação
          </Link>
          <Link href="/sobre" className="nav-hide-m">
            Sobre
          </Link>
          <Link href="/contato" className="nav-cta">
            Contato
          </Link>
        </nav>
      </div>
    </header>
  );
}
