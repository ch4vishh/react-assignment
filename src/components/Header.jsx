function Header() {
  return (
    <header className="header">
      <div className="header__terminal-line">
        ── academic terminal v2.0
      </div>
      <h1 className="header__title">
        <span className="header__title-white">STUDENT </span>
        <span className="header__title-cyan">SCOREBOARD</span>
      </h1>
      <div className="header__scanline" />
    </header>
  );
}

export default Header;
