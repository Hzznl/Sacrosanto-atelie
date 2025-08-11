import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Cross, Menu, X, ShoppingCart } from 'lucide-react';
import { useCart } from '@/context/CartContext';

const NavItem = ({ to, children, onClick }) => {
  const commonClasses = "relative text-sm font-medium transition-colors duration-300";
  const activeClass = "text-amber-400";
  const inactiveClass = "text-stone-100 hover:text-amber-400";

  return (
    <NavLink
      to={to}
      onClick={onClick}
      className={({ isActive }) => `${commonClasses} ${isActive ? activeClass : inactiveClass}`}
    >
      {({ isActive }) => (
        <>
          {children}
          {isActive && (
            <motion.div
              className="absolute -bottom-1 left-0 right-0 h-0.5 bg-amber-400"
              layoutId="underline"
              initial={false}
              transition={{ type: "spring", stiffness: 500, damping: 30 }}
            />
          )}
        </>
      )}
    </NavLink>
  );
};

const Header = () => {
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { getCartItemsCount } = useCart();
  const cartItemCount = getCartItemsCount();

  const closeMenu = () => setMobileMenuOpen(false);

  const navLinks = (
    <>
      <NavItem to="/" onClick={closeMenu}>Início</NavItem>
      <NavItem to="/sobre" onClick={closeMenu}>Sobre Nós</NavItem>
      <NavItem to="/loja" onClick={closeMenu}>Loja</NavItem>
      <NavItem to="/orcamento" onClick={closeMenu}>Orçamentos</NavItem>
      <NavItem to="/blog" onClick={closeMenu}>Blog</NavItem>
      <NavItem to="/contato" onClick={closeMenu}>Contato</NavItem>
      <NavItem to="/login" onClick={closeMenu}>Login</NavItem>
    </>
  );

  return (
    <header className="bg-[#4a2e2a] shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <NavLink to="/" className="flex items-center space-x-2">
            <Cross className="h-8 w-8 text-amber-400" />
            <span className="text-xl font-semibold text-white tracking-wider">Sacrosanto Ateliê</span>
          </NavLink>
          <nav className="hidden md:flex items-center space-x-8">
            {navLinks}
          </nav>
          <div className="flex items-center gap-4">
            <NavLink to="/carrinho" className="relative text-white hover:text-amber-400 transition-colors">
              <ShoppingCart size={24} />
              {cartItemCount > 0 && (
                <motion.span
                  className="absolute -top-2 -right-2 bg-amber-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 500, damping: 20 }}
                >
                  {cartItemCount}
                </motion.span>
              )}
            </NavLink>
            <div className="md:hidden">
              <button
                onClick={() => setMobileMenuOpen(!isMobileMenuOpen)}
                className="text-white hover:text-amber-400 transition-colors"
                aria-label="Abrir menu"
              >
                <Menu size={28} />
              </button>
            </div>
          </div>
        </div>
      </div>
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden absolute top-0 left-0 w-full bg-[#4a2e2a] shadow-lg z-50"
          >
            <div className="px-4 pt-4 pb-6">
              <div className="flex justify-between items-center mb-6">
                 <NavLink to="/" className="flex items-center space-x-2" onClick={closeMenu}>
                    <Cross className="h-8 w-8 text-amber-400" />
                    <span className="text-xl font-semibold text-white tracking-wider">Sacrosanto Ateliê</span>
                </NavLink>
                <button
                  onClick={closeMenu}
                  className="text-white hover:text-amber-400"
                  aria-label="Fechar menu"
                >
                  <X size={28} />
                </button>
              </div>
              <nav className="flex flex-col items-center space-y-6">
                {navLinks}
              </nav>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;