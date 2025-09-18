"use client";

import SearchBox from "@/components/SearchBox/SearchBox";
import { fetchNotes } from "@/lib/api/clientApi";
import { Tag } from "@/types/note";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { useState } from "react";
import NoteList from "@/components/NoteList/NoteList";
import css from "@/app/(private routes)/notes/filter/[...slug]/NotesPage.module.css";
import Pagination from "@/components/Pagination/Pagination";
import { useDebouncedCallback } from "use-debounce";
import Link from "next/link";

interface NotesClientProps {
  tag?: Tag;
}

export default function NotesClient({ tag }: NotesClientProps) {
  const [page, setPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState("");

  const { data } = useQuery({
    queryKey: ["notes", page, searchQuery, tag],
    queryFn: () => fetchNotes(page, searchQuery, tag),
    placeholderData: keepPreviousData,
    refetchOnMount: false,
  });
  const totalPages = data?.totalPages || 0;
  const debauncedSearch = useDebouncedCallback((newQuery: string) => {
    setSearchQuery(newQuery);
    setPage(1);
  }, 300);

  return (
    <div className={css.app}>
      <div className={css.toolbar}>
        <SearchBox onSearch={debauncedSearch} />
        {totalPages > 1 && (
          <Pagination
            handlePageChange={setPage}
            currentPage={page}
            totalPages={totalPages}
          />
        )}

        <Link href={"/notes/action/create"}>
          {" "}
          <button className={css.button}>Create note +</button>{" "}
        </Link>
      </div>
      {data?.notes && <NoteList notes={data?.notes} />}
    </div>
  );
}
