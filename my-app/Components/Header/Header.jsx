import "./Header.css";
const Header = () => {
  return (
    <header className="header">
      <div className="id">
        <img
          src="https://thehub.io/_nuxt/img/462d7eb.png"
          alt="Logo"
          className="header-logo"
        />
      </div>
      <div className="Navs">
        <nav className="header-nav1">
          <ul>
            <li>Find jobs</li>
            <li>Browse startups</li>
          </ul>
        </nav>
        <nav className="header-nav2">
          <ul>
            <li>Pricing</li>
            <li>
              Scout
              <span>
                <button className="btn">New</button>
              </span>
            </li>
            <li>For Startups</li>
          </ul>
        </nav>
        <nav className="header-nav3">
          <ul>
            <li>Sign up</li>
            <li>Log in</li>
          </ul>
        </nav>
      </div>
    </header>
  );
};
export default Header;
