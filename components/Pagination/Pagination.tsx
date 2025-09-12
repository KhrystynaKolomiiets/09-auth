import ReactPaginate from "react-paginate";
import css from "@/components/Pagination/Pagination.module.css"
interface PaginationProps {
  handlePageChange: (currentPage: number) => void;
  currentPage: number;
  totalPages: number;
}
export default function Pagination({
  handlePageChange,
  currentPage,
  totalPages,
}: PaginationProps) {
  return (
    <ReactPaginate
      nextLabel=">"
      onPageChange={({ selected }) => handlePageChange(selected + 1)}
      pageRangeDisplayed={5}
      pageCount={totalPages}
      forcePage={currentPage - 1}
      previousLabel="<"
      containerClassName={css.pagination}
      activeClassName={css.active}
    />
  );
}
