import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaSearch, FaBars, FaPhoneAlt } from 'react-icons/fa';
import { Container } from '../ui/Container';
import { Button } from '../ui/Button';
import { NavItem } from './NavItem';
import { MegaMenu } from './MegaMenu';
import { MobileDrawer } from './MobileDrawer';
import { SearchModal } from './SearchModal';

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Courses', href: '/courses', hasMegaMenu: true },
  { label: 'Results', href: '/results' },
  { label: 'Faculties', href: '/faculties' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Admissions', href: '/admissions' },
  { label: 'Contact', href: '/contact' },
];

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [megaMenuOpen, setMegaMenuOpen] = useState(false);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 ease-in-out ${
          isScrolled
            ? 'h-[70px] md:h-[70px] bg-white/95 backdrop-blur-lg shadow-md border-b border-gray-200'
            : 'h-[70px] md:h-[80px] bg-transparent'
        }`}
      >
        <Container className="h-full">
          <div className="flex items-center justify-between h-full">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-1.5 group">
              <span className="font-black text-2xl md:text-3xl tracking-tighter">
                <span className="text-google-green">G</span>
                <span className="text-google-red">e</span>
                <span className="text-google-yellow">n</span>
                <span className="text-google-green">i</span>
                <span className="text-google-blue">u</span>
                <span className="text-google-red">s</span>
              </span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center h-full">
              {navLinks.map((link) => (
                <NavItem
                  key={link.label}
                  label={link.label}
                  href={link.href}
                  hasMegaMenu={link.hasMegaMenu}
                  onMouseEnter={() => link.hasMegaMenu && setMegaMenuOpen(true)}
                  onMouseLeave={() => link.hasMegaMenu && setMegaMenuOpen(false)}
                />
              ))}
            </nav>

            {/* Right Actions */}
            <div className="flex items-center gap-3 md:gap-4">
              <button
                onClick={() => setSearchOpen(true)}
                className="p-2 text-text-primary hover:text-primary transition-colors focus-ring rounded-lg"
                aria-label="Search"
              >
                <FaSearch size={20} />
              </button>

              <div className="hidden md:flex items-center gap-3">
                <Button variant="outline" size="sm" className="gap-2">
                  <FaPhoneAlt size={14} />
                  <span>Call Now</span>
                </Button>
                <Button variant="gradient" size="sm" className="bg-gradient-to-r from-blue-600 to-purple-600 text-white border-0 shadow-md hover:shadow-lg">
                  Admission
                </Button>
              </div>

              {/* Mobile Menu Toggle */}
              <button
                onClick={() => setMobileDrawerOpen(true)}
                className="lg:hidden p-2 text-text-primary hover:text-primary transition-colors focus-ring rounded-lg"
                aria-label="Open menu"
              >
                <FaBars size={24} />
              </button>
            </div>
          </div>
        </Container>

        {/* Mega Menu Overlay attached to Navbar */}
        <MegaMenu
          isOpen={megaMenuOpen}
          onMouseEnter={() => setMegaMenuOpen(true)}
          onMouseLeave={() => setMegaMenuOpen(false)}
        />
      </header>

      {/* Modals & Drawers */}
      <MobileDrawer isOpen={mobileDrawerOpen} onClose={() => setMobileDrawerOpen(false)} />
      <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
};
