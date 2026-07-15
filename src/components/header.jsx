function Header() {
  return (
    <header className="header">
      <div className="logo">
        Snap<span>X</span>
        <small>Photography Contest</small>
      </div>

      <nav>
        <a>Home</a>
        <a>Photos & Videos</a>
        <a>Categories</a>
        <a>Users</a>
      </nav>

      <button className="login-btn">Sign In/Up</button>
    </header>
  );
}

export default Header;