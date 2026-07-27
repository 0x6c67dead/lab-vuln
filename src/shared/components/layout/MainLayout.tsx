import { ReactNode } from 'react';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { Toaster } from '../ui/Toast';

interface MainLayoutProps {
  children: ReactNode;
  showFooter?: boolean;
}

const MainLayout = ({ children, showFooter = true }: MainLayoutProps) => (
  <div className="flex flex-col min-h-screen bg-[#FAFAFA]">
    <Navbar />
    <main className="flex-1 pt-[120px] md:pt-[104px]" id="main-content">
      {children}
    </main>
    {showFooter && <Footer />}
    <Toaster />
  </div>
);

export { MainLayout };
