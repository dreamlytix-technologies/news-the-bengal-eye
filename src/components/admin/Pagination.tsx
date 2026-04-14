interface PaginationProps {
  page: number;
  totalPages: number;
  totalItems: number;
  perPage: number;
  label?: string;
  onPageChange: (page: number) => void;
}

export default function Pagination({ page, totalPages, totalItems, perPage, label = "items", onPageChange }: PaginationProps) {
  const from = totalItems > 0 ? (page - 1) * perPage + 1 : 0;
  const to = Math.min(page * perPage, totalItems);

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1)
    .filter((p) => p === 1 || p === totalPages || Math.abs(p - page) <= 1)
    .reduce<(number | string)[]>((acc, p, i, arr) => {
      if (i > 0 && p - (arr[i - 1] as number) > 1) acc.push("...");
      acc.push(p);
      return acc;
    }, []);

  return (
    <div className="flex-shrink-0 bg-white border-t border-gray-200 px-4 py-4 flex items-center justify-between">
      <p className="text-[10px] text-gray-500">
        Showing {from}–{to} of {totalItems} {label}
      </p>
      {totalPages > 1 && (
        <div className="flex gap-1">
          <button
            onClick={() => onPageChange(Math.max(1, page - 1))}
            disabled={page === 1}
            className="px-2 h-7 rounded text-[10px] font-medium border border-gray-200 text-gray-600 hover:border-gray-400 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
          >
            Prev
          </button>
          {pages.map((p, i) =>
            typeof p === "string" ? (
              <span key={`ellipsis-${i}`} className="w-7 h-7 flex items-center justify-center text-gray-400 text-[10px]">
                ...
              </span>
            ) : (
              <button
                key={p}
                onClick={() => onPageChange(p)}
                className={`w-7 h-7 rounded text-[10px] font-medium transition-colors ${
                  p === page
                    ? "bg-[#C41E3A] text-white"
                    : "border border-gray-200 text-gray-600 hover:border-gray-400"
                }`}
              >
                {p}
              </button>
            )
          )}
          <button
            onClick={() => onPageChange(Math.min(totalPages, page + 1))}
            disabled={page === totalPages}
            className="px-2 h-7 rounded text-[10px] font-medium border border-gray-200 text-gray-600 hover:border-gray-400 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
}
