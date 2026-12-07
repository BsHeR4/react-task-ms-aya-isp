import { IoMdArrowRoundBack, IoMdArrowRoundForward } from "react-icons/io"
import type { PaginationProps } from "../../interfaces"

const Pagination = ({
    currentPage,
    lastPage,
    onPageChange,
    className = "",
}: PaginationProps) => {
    if (lastPage <= 1) return null

    const pages = Array.from({ length: lastPage }, (_, i) => i + 1)
    const isFirstPage = currentPage <= 1
    const isLastPage = currentPage >= lastPage

    const handlePageSelect = (page: number) => {
        if (page < 1 || page > lastPage || page === currentPage) return
        onPageChange(page)
    }

    return (
        <nav aria-label="Pagination" className={`w-full select-none ${className}`}>
            <ul className="flex w-full items-center justify-between gap-1">
                {/* Previous */}
                <li>
                    <button
                        type="button"
                        disabled={isFirstPage}
                        aria-disabled={isFirstPage}
                        onClick={() => handlePageSelect(currentPage - 1)}
                        className={`flex items-center gap-2 text-xl text-white ${
                            isFirstPage
                                ? "cursor-not-allowed opacity-50"
                                : "cursor-pointer hover:text-indigo-300"
                        }`}
                    >
                        <IoMdArrowRoundBack /> Previous
                    </button>
                </li>

                {/* Page numbers */}
                <li className="flex gap-1">
                    <ul className="flex gap-1">
                        {pages.map((page) => {
                            const isActive = page === currentPage

                            return (
                                <li key={page}>
                                    <button
                                        type="button"
                                        aria-current={isActive ? "page" : undefined}
                                        onClick={() => handlePageSelect(page)}
                                        className={`flex h-9 min-w-9 items-center justify-center rounded-md text-sm font-medium transition ${
                                            isActive
                                                ? "border border-zinc-900 bg-zinc-100 text-zinc-900"
                                                : "cursor-pointer text-white hover:bg-zinc-100 hover:text-zinc-900"
                                        }`}
                                    >
                                        {page}
                                    </button>
                                </li>
                            )
                        })}
                    </ul>
                </li>

                {/* Next */}
                <li>
                    <button
                        type="button"
                        disabled={isLastPage}
                        aria-disabled={isLastPage}
                        onClick={() => handlePageSelect(currentPage + 1)}
                        className={`flex items-center gap-2 text-xl text-white ${
                            isLastPage
                                ? "cursor-not-allowed opacity-50"
                                : "cursor-pointer hover:text-indigo-300"
                        }`}
                    >
                        Next <IoMdArrowRoundForward />
                    </button>
                </li>
            </ul>
        </nav>
    )
}

export default Pagination