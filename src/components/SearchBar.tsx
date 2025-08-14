import React, { useState } from "react";

interface SearchBarProps {
  setUsername: (username: string) => void;
}

function SearchBar({ setUsername }: SearchBarProps) {
  const [input, setInput] = useState("");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setUsername(input);
  };
  return (
    <div className="flex w-full mt-2 justify-center items-center mx-auto  bg-gray-200 rounded-2xl min-md:w-[90%] min-lg:w-[70%] ">
      <form
        action="post"
        onSubmit={handleSubmit}
        className="w-full p-4 flex justify-between gap-2.5"
      >
        <input
          type="text"
          className="py-2 px-2 w-full outline-blue-600 border-l-black border rounded"
          onChange={(e) => {
            setInput(e.target.value);
          }}
          value={input}
        />
        <button
          type="submit"
          className="py-2 px-6 bg-green-500 text-white rounded"
        >
          Search
        </button>
      </form>
    </div>
  );
}

export default SearchBar;
