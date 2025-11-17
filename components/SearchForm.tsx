"use client";

import { useRef } from "react";
import SearchFormReset from "./SearchFormReset";
import { Search } from "lucide-react";

const SearchForm = ({ query }: { query?: string }) => {
  const inputRef = useRef<HTMLInputElement>(null);

  return (
    <form action="/" className="search-form">
      <input
        name="query"
        ref={inputRef}
        defaultValue={query}
        className="search-input"
        placeholder="Search Startups"
      />
      <div className="flex gap-2">
        {query && <SearchFormReset inputRef={inputRef} />}
        <button type="submit" className="search-btn text-white">
          <Search className="size-5" />
        </button>
      </div>
    </form>
  );
};

export default SearchForm;
