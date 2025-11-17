"use client";

import { useRouter } from "next/navigation";
import { X } from "lucide-react";
import { RefObject } from "react";

type SearchFormResetProps = {
  inputRef: RefObject<HTMLInputElement | null>;
};

const SearchFormReset = ({ inputRef }: SearchFormResetProps) => {
  const router = useRouter();

  const clearInput = (e: React.MouseEvent) => {
    e.preventDefault();

    if (inputRef.current) {
      inputRef.current.value = "";
      inputRef.current.focus();
    }

    router.replace("/"); 
  };

  return (
    <button onClick={clearInput} className="search-btn text-white" type="button">
      <X className="size-5" />
    </button>
  );
};

export default SearchFormReset;
