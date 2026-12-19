import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router';
import './Header.css';

const SubmenuLink = ({ item, onNavigate }) => (
  <li className={item.children?.length ? 'nav-submenu-group' : undefined}>
    <Link
      className="nav-submenu-link"
      to={item.path}
      onClick={() => {
        onNavigate();
        window.scrollTo(0, 0);
      }}
    >
      {item.label}
    </Link>
    {item.children?.length > 0 && (
      <ul className="nav-submenu-nested">
        {item.children.map((child) => (
          <SubmenuLink key={child.path} item={child} onNavigate={onNavigate} />
        ))}
      </ul>
    )}
  </li>
);

const NavigationItem = ({ item }) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);
  const closeMenu = () => setIsOpen(false);

  useEffect(() => {
    if (!isOpen) {
      return undefined;
    }

    const closeOnOutsidePointer = (event) => {
      if (!dropdownRef.current?.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('pointerdown', closeOnOutsidePointer);
    return () =>
      document.removeEventListener('pointerdown', closeOnOutsidePointer);
  }, [isOpen]);

  return item.children?.length ? (
    <li className="nav-dropdown">
      <details
        ref={dropdownRef}
        open={isOpen}
        onToggle={(event) => setIsOpen(event.currentTarget.open)}
      >
        <summary className="nav-link">{item.label}</summary>
        <ul className="nav-dropdown-menu">
          {item.children.map((child) => (
            <SubmenuLink key={child.path} item={child} onNavigate={closeMenu} />
          ))}
        </ul>
      </details>
    </li>
  ) : (
    <li>
      <Link
        className="nav-link"
        to={item.path}
        onClick={() => window.scrollTo(0, 0)}
      >
        {item.label}
      </Link>
    </li>
  );
};

const Header = ({ homePath, navigation }) => (
  <header className="site-header">
    <Link
      className="wordmark"
      to={homePath}
      aria-label="Draw Red home"
      onClick={() => window.scrollTo(0, 0)}
    >
      <img
        className="wordmark-symbol"
        src={`${import.meta.env.BASE_URL}favicon.svg`}
        alt=""
      />
      <span>
        DRAW <span className="wordmark-red">RED</span>
      </span>
    </Link>
    <nav aria-label="Main navigation">
      <ul className="site-navigation">
        {navigation.map((item) => (
          <NavigationItem key={item.path} item={item} />
        ))}
      </ul>
    </nav>
  </header>
);

export default Header;
