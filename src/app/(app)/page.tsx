import { MainLayout } from '@/shared/components/layout/MainLayout';
import { HeroSection } from '@/shared/components/sections/HeroSection';
import { CategoriesSection } from '@/shared/components/sections/CategoriesSection';
import { FeaturedProductsSection } from '@/shared/components/sections/FeaturedProductsSection';
import { FeaturedStoresSection } from '@/shared/components/sections/FeaturedStoresSection';
import { BenefitsSection } from '@/shared/components/sections/BenefitsSection';
import { TestimonialsSection } from '@/shared/components/sections/TestimonialsSection';
import { NewsletterSection } from '@/shared/components/sections/NewsletterSection';
import { mockProdutos, mockCategorias, mockLojas, mockBanners } from '@/shared/lib/mocks';

export default function HomePage() {
  const produtosDestaque = mockProdutos.filter((p) => p.destaque);
  const lojasDestaque = mockLojas.slice(0, 4);
  const categorias = mockCategorias.filter((c) => c.ativa);
  const banner = mockBanners[0];

  return (
    <MainLayout>
      <HeroSection banner={banner} />
      <CategoriesSection categorias={categorias} />
      <FeaturedProductsSection produtos={produtosDestaque} />
      <FeaturedStoresSection lojas={lojasDestaque} />
      <BenefitsSection />
      <TestimonialsSection />
      <NewsletterSection />
    </MainLayout>
  );
}
