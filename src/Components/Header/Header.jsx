import { useEffect, useState } from 'react';
import './Header.css';
import ANARC from "./../../assets/AnarcLogo.png"
const defaultNavItems = ['HOME', 'EVENT', 'TEAM', 'PROJECT', 'CONTACT'];

export default function Header({ logo = ANARC, navItems = defaultNavItems, onMenuClick }) {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const updateHeader = () => setIsScrolled(window.scrollY > 8);
    updateHeader();
    window.addEventListener('scroll', updateHeader, { passive: true });
    return () => window.removeEventListener('scroll', updateHeader);
  }, []);

  return (
    <header className={`site-header${isScrolled ? ' site-header--scrolled' : ''}`}>
      <div className="site-header__inner">
        <a className="site-header__logo" href="/" aria-label="ANARC home">
          <img src={ANARC} alt='ANARC' style={{ height: '40px', display: 'block' }}/>
        </a>
        <nav className="site-header__nav" aria-label="Main navigation">
          {navItems.slice(0, 5).map((item) => <a key={item} href="#" onClick={(event) => event.preventDefault()}>{item}</a>)}
        </nav>
        <button className="site-header__menu" type="button" aria-label="Open navigation menu" onClick={onMenuClick}>
          <span /><span /><span />
        </button>
      </div>
    </header>
  );
}
