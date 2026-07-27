import { Banner } from '@/shared/types';

export const mockBanners: Banner[] = [
  {
    id: 'banner-01',
    titulo: 'Tecnologia que transforma',
    subtitulo: 'Descubra os melhores eletrônicos com os menores preços do mercado',
    imagem: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=1600&q=80',
    cta_texto: 'Explorar Eletrônicos',
    cta_link: '/produtos?categoria=eletronicos',
    ativo: true,
    ordem: 1,
  },
  {
    id: 'banner-02',
    titulo: 'Moda para todos os estilos',
    subtitulo: 'As últimas tendências com entrega rápida e qualidade garantida',
    imagem: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1600&q=80',
    cta_texto: 'Ver Coleção',
    cta_link: '/produtos?categoria=moda',
    ativo: true,
    ordem: 2,
  },
  {
    id: 'banner-03',
    titulo: 'Casa & Decoração',
    subtitulo: 'Transforme seu espaço com móveis e decoração de design exclusivo',
    imagem: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=1600&q=80',
    cta_texto: 'Decorar Minha Casa',
    cta_link: '/produtos?categoria=moveis',
    ativo: true,
    ordem: 3,
  },
];
