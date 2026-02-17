import { NavLink } from 'react-router-dom';
import { useState, useEffect } from 'react';
import '../index.css';

const Navbar = ({ theme, toggleTheme }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  // Add scroll effect
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className="navbar" style={{
      backgroundColor: 'var(--navbar-bg, white)',
      boxShadow: isScrolled ? '0 2px 10px rgba(0, 0, 0, 0.1)' : 'none',
      padding: '1rem 0',
      position: 'fixed',
      width: '100%',
      top: 0,
      left: 0,
      zIndex: 1000,
      transition: 'all 0.3s ease',
    }}>
      <div className="container" style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
      }}>
        {/* Logo */}
        <div className="logo" style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem',
          textDecoration: 'none',
          color: 'var(--accent-color)',
          fontWeight: 'bold',
          fontSize: '1.5rem',
        }}>
          <span role="img" aria-label="Cat">🐱</span>
          <span>MeowMood</span>
        </div>

        {/* Desktop Menu */}
        <div className="desktop-menu" style={{
          display: 'none',
          gap: '2rem',
          '@media (min-width: 768px)': {
            display: 'flex',
          },
        }}>
          <NavLink
            to="/"
            className={({ isActive }) =>
              isActive ? 'nav-link active' : 'nav-link'
            }
          >
            HOME
          </NavLink>
          <NavLink
            to="/about"
            className={({ isActive }) =>
              isActive ? 'nav-link active' : 'nav-link'
            }
          >
            ABOUT
          </NavLink>
          <NavLink
            to="/bibliography"
            className={({ isActive }) =>
              isActive ? 'nav-link active' : 'nav-link'
            }
          >
            BIBLIOGRAPHY
          </NavLink>
          <NavLink
            to="/contact"
            className={({ isActive }) =>
              isActive ? 'nav-link active' : 'nav-link'
            }
          >
            CONTACT
          </NavLink>
          <NavLink
            to="/emotion-categories"
            className={({ isActive }) =>
              isActive ? 'nav-link active' : 'nav-link'
            }
          >
            MOODLIBRARY
          </NavLink>

          {/* Theme Toggler */}
          <button
            onClick={toggleTheme}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              color: 'var(--text-dark)',
              fontSize: '1.25rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '0.25rem',
              borderRadius: '50%',
              transition: 'all 0.3s ease',
              marginLeft: '1rem',
              ':hover': {
                color: 'var(--primary-color)',
                transform: 'rotate(30deg)',
              },
            }}
            aria-label={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
          >
            {theme === 'light' ? '🌙' : '☀️'}
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="mobile-menu-button"
          onClick={toggleMenu}
          style={{
            background: 'none',
            border: 'none',
            fontSize: '1.5rem',
            cursor: 'pointer',
            color: 'var(--accent-color)',
            '@media (min-width: 768px)': {
              display: 'none',
            },
          }}
          aria-label="Toggle menu"
        >
          ☰
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMenuOpen && (
        <div className="mobile-menu-dropdown" style={{
          backgroundColor: 'white',
          position: 'absolute',
          top: '100%',
          left: 0,
          right: 0,
          padding: '1rem',
          boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
          display: 'flex',
          flexDirection: 'column',
          gap: '1rem',
          zIndex: 999,
        }}>
          <NavLink
            to="/"
            className={({ isActive }) =>
              `nav-link ${isActive ? 'active' : ''}`
            }
            onClick={toggleMenu}
          >
            HOME
          </NavLink>
          <NavLink
            to="/about"
            className={({ isActive }) =>
              `nav-link ${isActive ? 'active' : ''}`
            }
            onClick={toggleMenu}
          >
            ABOUT
          </NavLink>
          <NavLink
            to="/bibliography"
            className={({ isActive }) =>
              `nav-link ${isActive ? 'active' : ''}`
            }
            onClick={toggleMenu}
          >
            BIBLIOGRAPHY
          </NavLink>
          <NavLink
            to="/contact"
            className={({ isActive }) =>
              `nav-link ${isActive ? 'active' : ''}`
            }
            onClick={toggleMenu}
          >
            CONTACT
          </NavLink>
          <NavLink
            to="/emotion-categories"
            className={({ isActive }) =>
              `nav-link ${isActive ? 'active' : ''}`
            }
            onClick={toggleMenu}
          >
            MOODLIBRARY
          </NavLink>
        </div>
      )}

      <style jsx>{
        `
        @media (min-width: 768px) {
          .desktop-menu {
            display: flex !important;
          }
          .mobile-menu-button {
            display: none !important;
          }
        }

        .nav-link {
          color: var(--text-dark);
          text-decoration: none;
          font-weight: 500;
          padding: 0.5rem 0.75rem;
          position: relative;
          transition: all 0.3s ease;
          border-radius: 4px;
        }
        
        .nav-link:hover {
          background: var(--gradient-light);
          color: var(--gradient-start);
          transform: translateY(-2px);
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
        }

        .nav-link.active {
          color: var(--gradient-start);
          font-weight: 600;
        }

        .nav-link.active::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 0;
          width: 100%;
          height: 2px;
          background: linear-gradient(90deg, var(--gradient-start), var(--gradient-end));
        }

        @media (max-width: 767px) {
          .desktop-menu {
            display: none;
          }
          
          .mobile-menu-dropdown {
            display: flex;
            flex-direction: column;
            gap: 0.5rem;
            padding: 1rem 2rem;
            background-color: var(--light-bg);
          }
          
          .nav-link {
            padding: 0.75rem 1rem;
            margin: 0.25rem 0;
          }
          
          .mobile-menu-dropdown .nav-link:hover {
            background-color: var(--secondary-color);
            padding-left: 1.25rem;
          }
        }
        `
      }</style>
    </nav>
  );
};

export default Navbar;
