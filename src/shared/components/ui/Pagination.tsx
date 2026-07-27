import { ChevronLeft, ChevronRight, MoreHorizontal } from 'lucide-react';

interface PaginationProps {
  total: number;
  page: number;
  perPage?: number;
  onPageChange: (page: number) => void;
  className?: string;
}

const Pagination = ({
  total,
  page,
  perPage = 12,
  onPageChange,
  className = '',
}: PaginationProps) => {
  const totalPages = Math.ceil(total / perPage);

  if (totalPages <= 1) return null;

  const getPages = (): (number | 'ellipsis')[] => {
    const pages: (number | 'ellipsis')[] = [];

    if (totalPages <= 7) {
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    }

    pages.push(1);
    if (page > 3) pages.push('ellipsis');
    for (let i = Math.max(2, page - 1); i <= Math.min(totalPages - 1, page + 1); i++) {
      pages.push(i);
    }
    if (page < totalPages - 2) pages.push('ellipsis');
    pages.push(totalPages);

    return pages;
  };

  return (
    <nav
      aria-label="Paginação"
      className={`flex items-center gap-1 ${className}`}
    >
      <button
        onClick={() => onPageChange(page - 1)}
        disabled={page === 1}
        aria-label="Página anterior"
        className="h-9 w-9 flex items-center justify-center rounded-[8px] border border-[#E5E7EB]
          text-[#6B7280] hover:bg-[#F4F6F8] hover:text-[#1F2937] transition-colors
          disabled:opacity-40 disabled:cursor-not-allowed"
      >
        <ChevronLeft size={16} />
      </button>

      {getPages().map((p, i) =>
        p === 'ellipsis' ? (
          <span key={`ellipsis-${i}`} className="h-9 w-9 flex items-center justify-center text-[#9CA3AF]">
            <MoreHorizontal size={16} />
          </span>
        ) : (
          <button
            key={p}
            onClick={() => onPageChange(p)}
            aria-label={`Página ${p}`}
            aria-current={page === p ? 'page' : undefined}
            className={[
              'h-9 w-9 flex items-center justify-center rounded-[8px] text-sm font-medium',
              'transition-all duration-150',
              page === p
                ? 'bg-[#007C91] text-white shadow-sm'
                : 'border border-[#E5E7EB] text-[#6B7280] hover:bg-[#F4F6F8] hover:text-[#1F2937]',
            ].join(' ')}
          >
            {p}
          </button>
        )
      )}

      <button
        onClick={() => onPageChange(page + 1)}
        disabled={page === totalPages}
        aria-label="Próxima página"
        className="h-9 w-9 flex items-center justify-center rounded-[8px] border border-[#E5E7EB]
          text-[#6B7280] hover:bg-[#F4F6F8] hover:text-[#1F2937] transition-colors
          disabled:opacity-40 disabled:cursor-not-allowed"
      >
        <ChevronRight size={16} />
      </button>
    </nav>
  );
};

export { Pagination };
