import { Link } from "react-router-dom"

function Header() {
  return (
    <header className="header">
      <div className="header-inner">
        <div className="header-center">
          <nav className="header-nav desktop-nav" aria-label="Hovedmeny">
            <Link to="/om-oss" className="nav-link nav-left">
              Om oss
            </Link>

            <Link to="/meny" className="nav-link nav-right">
              Meny
            </Link>
          </nav>

          <Link to="/" className="logo-link" aria-label="Sola Bistro">
            <img src="/images/logo.png" alt="Sola Bistro" className="logo" />
          </Link>
        </div>

        <nav className="mobile-nav" aria-label="Mobilmeny">
          <Link to="/om-oss">Om oss</Link>
          <Link to="/meny">Meny</Link>
        </nav>
      </div>
    </header>
  )
}

export default Header