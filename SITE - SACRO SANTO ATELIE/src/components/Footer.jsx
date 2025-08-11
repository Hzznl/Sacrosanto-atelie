import React from 'react';
import { NavLink } from 'react-router-dom';
import { Cross, Facebook, Instagram, Twitter } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-[#4a2e2a] text-stone-200">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="flex flex-col items-center md:items-start text-center md:text-left col-span-1 md:col-span-2">
            <NavLink to="/" className="flex items-center space-x-2 mb-4">
              <Cross className="h-8 w-8 text-amber-400" />
              <span className="text-xl font-semibold text-white">Sacrosanto Ateliê</span>
            </NavLink>
            <p className="text-sm max-w-xs">A fé moldada em cada detalhe. Peças artesanais feitas com devoção e arte.</p>
          </div>
          
          <div className="text-center md:text-left">
            <p className="font-semibold text-white mb-4 uppercase tracking-wider">Navegação</p>
            <nav className="flex flex-col space-y-2">
              <NavLink to="/" className="text-sm hover:text-amber-400 transition-colors">Início</NavLink>
              <NavLink to="/sobre" className="text-sm hover:text-amber-400 transition-colors">Sobre Nós</NavLink>
              <NavLink to="/loja" className="text-sm hover:text-amber-400 transition-colors">Loja</NavLink>
              <NavLink to="/orcamento" className="text-sm hover:text-amber-400 transition-colors">Orçamentos</NavLink>
              <NavLink to="/blog" className="text-sm hover:text-amber-400 transition-colors">Blog</NavLink>
              <NavLink to="/contato" className="text-sm hover:text-amber-400 transition-colors">Contato</NavLink>
            </nav>
          </div>

          <div className="text-center md:text-left">
            <p className="font-semibold text-white mb-4 uppercase tracking-wider">Siga-nos</p>
            <div className="flex justify-center md:justify-start space-x-4">
              <a href="#" className="hover:text-amber-400 transition-colors" aria-label="Facebook"><Facebook size={24} /></a>
              <a href="#" className="hover:text-amber-400 transition-colors" aria-label="Instagram"><Instagram size={24} /></a>
              <a href="#" className="hover:text-amber-400 transition-colors" aria-label="Twitter"><Twitter size={24} /></a>
            </div>
          </div>
        </div>
        <div className="border-t border-stone-600 mt-8 pt-6 text-center text-xs text-stone-400">
          <p>&copy; {new Date().getFullYear()} Sacrosanto Ateliê. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;