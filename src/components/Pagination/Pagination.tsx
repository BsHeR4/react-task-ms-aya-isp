import { IoMdArrowRoundBack, IoMdArrowRoundForward } from "react-icons/io"
import type { PaginationProps } from "../../interfaces"

/**
 * Accessible pagination bar component for navigating paginated datasets.
 * Renders previous/next controls and numbered page buttons when more than one page exists.
 *
 * @param props - Current page index, total page count, page change callback, and optional wrapper classes.
 * @returns The rendered `<nav>` pagination element, or `null` when `lastPage` is less than or equal to 1.
 */
const Pagination = ({
    currentPage,
    lastPage,
    onPageChange,
    className = "",
}: PaginationProps) => {
    // Hide pagination controls when there are no additional pages to browse
    if (lastPage <= 1) return null

    const pages = Array.from({ length: lastPage }, (_, i) => i + 1)
    const isFirstPage = currentPage <= 1
    const isLastPage = currentPage >= lastPage

    /**
     * Validates a target page number against boundaries and current state before invoking `onPageChange`.
     *
     * @param page - Target 1-based page number requested by the user.
     */
    const handlePageSelect = (page: number) => {
        if (page < 1 || page > lastPage || page === currentPage) return
        onPageChange(page)
    }

    return (
        <nav aria-label="Pagination" className={`w-full select-none ${className}`}>
            <ul className="flex w-full items-center justify-between gap-1">
                {/* Previous page button */}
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

                {/* Numbered page buttons */}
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

                {/* Next page button */}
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