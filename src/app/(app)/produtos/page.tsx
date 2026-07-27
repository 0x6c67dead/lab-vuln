'use client';

import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { SlidersHorizontal, Grid2X2, List, ChevronDown } from 'lucide-react';
import { MainLayout } from '@/shared/components/layout/MainLayout';
import { ProductCard } from '@/shared/components/ui/ProductCard';
import { Breadcrumb } from '@/shared/components/ui/Breadcrumb';
import { SearchBar } from '@/shared/components/ui/SearchBar';
import { Pagination } from '@/shared/components/ui/Pagination';
import { Badge } from '@/shared/components/ui/Badge';
import { EmptyState } from '@/shared/components/ui/EmptyState';
import { Checkbox } from '@/shared/components/ui/Checkbox';
import { toast, Toaster } from '@/shared/components/ui/Toast';
import { mockProdutos, mockCategorias } from '@/shared/lib/mocks';
import { Produto } from '@/shared/types';
import { Package } from 'lucide-react';

const SORT_OPTIONS = [
  { value: 'relevancia', label: 'Relevância' },
  { value: 'preco-asc', label: 'Menor preço' },
  { value: 'preco-desc', label: 'Maior preço' },
  { value: 'avaliacao', label: 'Melhor avaliação' },
  { value: 'novidades', label: 'Novidades' },
];

const PER_PAGE = 8;

export default function ProdutosPage() {
  const [search, setSearch] = useState('');
  const [selectedCats, setSelectedCats] = useState<string[]>([]);
  const [sort, setSort] = useState('relevancia');
  const [page, setPage] = useState(1);
  const [layout, setLayout] = useState<'grid' | 'list'>('grid');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const filteredAndSorted = useMemo(() => {
    let result = [...mockProdutos];

    if (search) {
      result = result.filter(
        (p) =>
          p.nome.toLowerCase().includes(search.toLowerCase()) ||
          p.categoria_nome.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (selectedCats.length > 0) {
      result = result.filter((p) => selectedCats.includes(p.categoriaId));
    }

    switch (sort) {
      case 'preco-asc':
        result.sort((a, b) => a.preco - b.preco);
        break;
      case 'preco-desc':
        result.sort((a, b) => b.preco - a.preco);
        break;
      case 'avaliacao':
        result.sort((a, b) => b.rating - a.rating);
        break;
      case 'novidades':
        result.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
        break;
    }

    return result;
  }, [search, selectedCats, sort]);

  const paginated = filteredAndSorted.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  const toggleCat = (id: string) => {
    setSelectedCats((prev) =>
      prev.includes(id) ? prev.filter((c) => c !== id) : [...prev, id]
    );
    setPage(1);
  };

  const handleAddToCart = (produto: Produto) => {
    toast.success('Adicionado!', `${produto.nome} está no carrinho.`);
  };

  return (
    <MainLayout>
      <Toaster />
      <div className="container-app py-8">
        <Breadcrumb items={[{ label: 'Produtos' }]} className="mb-6" />

        <div className="flex flex-col md:flex-row gap-8">
          {/* Sidebar Filters */}
          <aside
            className={[
              'w-full md:w-64 shrink-0',
              sidebarOpen ? 'block' : 'hidden md:block',
            ].join(' ')}
          >
            <div className="bg-white rounded-[14px] border border-[#E5E7EB] p-5 sticky top-28">
              <h3 className="text-sm font-semibold text-[#1F2937] mb-4">Filtros</h3>

              <div>
                <p className="text-xs font-semibold text-[#9CA3AF] uppercase tracking-wider mb-3">
                  Categorias
                </p>
                <div className="space-y-2">
                  {mockCategorias.map((cat) => (
                    <div key={cat.id} className="flex items-center justify-between">
                      <Checkbox
                        label={cat.nome}
                        checked={selectedCats.includes(cat.id)}
                        onChange={() => toggleCat(cat.id)}
                        id={`cat-${cat.id}`}
                      />
                      <span className="text-[10px] text-[#9CA3AF] shrink-0">
                        {cat.total_produtos}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {selectedCats.length > 0 && (
                <button
                  onClick={() => setSelectedCats([])}
                  className="mt-4 text-xs text-[#EF4444] hover:underline"
                >
                  Limpar filtros
                </button>
              )}
            </div>
          </aside>

          {/* Main content */}
          <div className="flex-1 min-w-0">
            {/* Top bar */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-6">
              <div className="flex-1 w-full">
                <SearchBar
                  value={search}
                  onChange={setSearch}
                  placeholder="Buscar produtos..."
                  size="md"
                />
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  onClick={() => setSidebarOpen((v) => !v)}
                  className="md:hidden flex items-center gap-1.5 text-sm text-[#6B7280]
                    border border-[#E5E7EB] rounded-[10px] px-3 h-10 hover:bg-[#F4F6F8]"
                >
                  <SlidersHorizontal size={15} />
                  Filtros
                </button>

                <select
                  value={sort}
                  onChange={(e) => setSort(e.target.value)}
                  aria-label="Ordenar por"
                  className="text-sm border border-[#E5E7EB] rounded-[10px] px-3 h-10
                    text-[#1F2937] bg-white focus:outline-none focus:border-[#007C91]
                    cursor-pointer"
                >
                  {SORT_OPTIONS.map((o) => (
                    <option key={o.value} value={o.value}>{o.label}</option>
                  ))}
                </select>

                <div className="flex border border-[#E5E7EB] rounded-[10px] overflow-hidden">
                  <button
                    onClick={() => setLayout('grid')}
                    aria-label="Grade"
                    className={`w-10 h-10 flex items-center justify-center transition-colors
                      ${layout === 'grid' ? 'bg-[#007C91] text-white' : 'bg-white text-[#9CA3AF] hover:bg-[#F4F6F8]'}`}
                  >
                    <Grid2X2 size={16} />
                  </button>
                  <button
                    onClick={() => setLayout('list')}
                    aria-label="Lista"
                    className={`w-10 h-10 flex items-center justify-center transition-colors
                      ${layout === 'list' ? 'bg-[#007C91] text-white' : 'bg-white text-[#9CA3AF] hover:bg-[#F4F6F8]'}`}
                  >
                    <List size={16} />
                  </button>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 mb-4 text-sm text-[#6B7280]">
              <span>{filteredAndSorted.length} produtos encontrados</span>
              {selectedCats.length > 0 && (
                <Badge variant="primary" size="sm">{selectedCats.length} filtro(s) ativo(s)</Badge>
              )}
            </div>

            {paginated.length === 0 ? (
              <EmptyState
                icon={<Package size={28} />}
                title="Nenhum produto encontrado"
                description="Tente ajustar os filtros ou buscar por outro termo."
              />
            ) : (
              <div
                className={
                  layout === 'grid'
                    ? 'grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4'
                    : 'flex flex-col gap-3'
                }
              >
                {paginated.map((produto, i) => (
                  <motion.div
                    key={produto.id}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.04, duration: 0.3 }}
                  >
                    <ProductCard produto={produto} onAddToCart={handleAddToCart} />
                  </motion.div>
                ))}
              </div>
            )}

            {filteredAndSorted.length > PER_PAGE && (
              <div className="flex justify-center mt-10">
                <Pagination
                  total={filteredAndSorted.length}
                  page={page}
                  perPage={PER_PAGE}
                  onPageChange={(p) => { setPage(p); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
