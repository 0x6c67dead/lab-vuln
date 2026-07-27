'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, useEffect } from 'react';
import {
  Search,
  ShoppingCart,
  Heart,
  Bell,
  Menu,
  X,
  ChevronDown,
  User,
  Package,
  Settings,
  LogOut,
  Store,
  LayoutDashboard,
  Zap,
} from 'lucide-react';
import { Avatar } from '../ui/Avatar';
import { Badge } from '../ui/Badge';
import { Dropdown } from '../ui/Dropdown';
import { SearchBar } from '../ui/SearchBar';
import { mockUsuarioLogado } from '@/shared/lib/mocks';

const Navbar = () => {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const user = mockUsuarioLogado;

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, []);

  const cartCount = 3;

  const navLinks = [
    { label: 'Início', href: '/' },
    { label: 'Produtos', href: '/produtos' },
    { label: 'Lojas', href: '/lojas' },
    { label: 'Ofertas', href: '/produtos?destaque=true' },
  ];

  const userMenuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard size={14} />, onClick: () => {} },
    { id: 'profile', label: 'Meu Perfil', icon: <User size={14} />, onClick: () => {} },
    { id: 'orders', label: 'Meus Pedidos', icon: <Package size={14} />, onClick: () => {} },
    { id: 'settings', label: 'Configurações', icon: <Settings size={14} />, onClick: () => {} },
    { id: 'sep', label: '', separator: true },
    { id: 'logout', label: 'Sair', icon: <LogOut size={14} />, danger: true, onClick: () => {} },
  ];

  return (
    <header
      className={[
        'fixed top-0 left-0 right-0 z-40 transition-all duration-300',
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-[#E5E7EB]'
          : 'bg-white border-b border-[#E5E7EB]',
      ].join(' ')}
    >
      {/* Top bar */}
      <div className="bg-[#007C91] text-white hidden md:block">
        <div className="container-app flex items-center justify-between py-1.5 text-xs">
          <span className="flex items-center gap-1.5">
            <Zap size={12} />
            Frete grátis em compras acima de R$ 199
          </span>
          <div className="flex items-center gap-4">
            <Link href="/sobre" className="hover:text-[#EFD9B4] transition-colors">Sobre</Link>
            <Link href="/contato" className="hover:text-[#EFD9B4] transition-colors">Contato</Link>
            <Link href="/seja-vendedor" className="hover:text-[#EFD9B4] transition-colors flex items-center gap-1">
              <Store size={11} />
              Seja um vendedor
            </Link>
          </div>
        </div>
      </div>

      {/* Main nav */}
      <div className="container-app">
        <div className="flex items-center h-16 gap-4">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 shrink-0 mr-4">
            <div className="w-8 h-8 bg-[#007C91] rounded-[8px] flex items-center justify-center">
              <span className="text-white font-black text-sm">M</span>
            </div>
            <span className="text-xl font-black text-[#007C91] tracking-tight hidden sm:block">
              Mercatto
            </span>
          </Link>

          {/* Nav links */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={[
                  'px-3 py-1.5 rounded-[8px] text-sm font-medium transition-colors duration-150',
                  pathname === link.href
                    ? 'text-[#007C91] bg-[#e6f5f8]'
                    : 'text-[#6B7280] hover:text-[#1F2937] hover:bg-[#F4F6F8]',
                ].join(' ')}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Search */}
          <div className="flex-1 max-w-xl mx-4 hidden md:block">
            <SearchBar
              placeholder="Buscar produtos, marcas e lojas..."
              size="md"
              suggestions={['Smartphone', 'Notebook', 'Tênis', 'Sofá', 'Headphone']}
            />
          </div>

          {/* Actions */}
          <div className="flex items-center gap-1 ml-auto">
            {/* Mobile search */}
            <button
              className="md:hidden w-9 h-9 rounded-lg flex items-center justify-center
                text-[#6B7280] hover:bg-[#F4F6F8] transition-colors"
              aria-label="Buscar"
            >
              <Search size={18} />
            </button>

            {/* Wishlist */}
            <Link
              href="/favoritos"
              aria-label="Favoritos"
              className="relative w-9 h-9 rounded-lg flex items-center justify-center
                text-[#6B7280] hover:bg-[#F4F6F8] transition-colors"
            >
              <Heart size={18} />
            </Link>

            {/* Cart */}
            <Link
              href="/carrinho"
              aria-label={`Carrinho com ${cartCount} itens`}
              className="relative w-9 h-9 rounded-lg flex items-center justify-center
                text-[#6B7280] hover:bg-[#F4F6F8] transition-colors"
            >
              <ShoppingCart size={18} />
              {cartCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-[#EF4444] rounded-full
                  text-[9px] font-bold text-white flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>

            {/* User menu */}
            <Dropdown
              trigger={
                <div className="flex items-center gap-2 pl-1 pr-2 py-1 rounded-lg
                  hover:bg-[#F4F6F8] transition-colors cursor-pointer">
                  <Avatar
                    src={user.foto_perfil}
                    name={user.nome}
                    size="sm"
                  />
                  <ChevronDown size={13} className="text-[#9CA3AF] hidden sm:block" />
                </div>
              }
              items={userMenuItems}
              align="right"
            />

            {/* Mobile menu */}
            <button
              className="lg:hidden w-9 h-9 rounded-lg flex items-center justify-center
                text-[#6B7280] hover:bg-[#F4F6F8] transition-colors ml-1"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Menu"
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {/* Mobile search */}
        <div className="md:hidden pb-3">
          <SearchBar placeholder="Buscar produtos..." size="sm" />
        </div>
      </div>

      {/* Mobile nav */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#E5E7EB] bg-white">
          <nav className="container-app py-3 flex flex-col gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={[
                  'px-3 py-2.5 rounded-[10px] text-sm font-medium transition-colors',
                  pathname === link.href
                    ? 'text-[#007C91] bg-[#e6f5f8]'
                    : 'text-[#6B7280] hover:text-[#1F2937] hover:bg-[#F4F6F8]',
                ].join(' ')}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
};

export { Navbar };
