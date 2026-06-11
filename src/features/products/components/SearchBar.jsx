import { Search } from "lucide-react";

function SearchBar({ onSearch }) {
  return (
    <div className="relative w-full mb-6">
      <Search
        size={20}
        className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
      />
      <input
        type="text"
        placeholder="Search products..."
        onChange={(e) => onSearch(e.target.value)}
        className="
          w-full
          pl-12
          pr-4
          py-3
          bg-white
          border
          border-gray-200
          rounded-xl
          shadow-sm
          outline-none
          transition-all
          duration-200
          focus:border-blue-500
          focus:ring-4
          focus:ring-blue-100
          placeholder:text-gray-400
        "
      />
    </div>
  );
}

export default SearchBar;