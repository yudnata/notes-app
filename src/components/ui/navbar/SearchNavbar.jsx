import React from 'react';

const SearchNavbar = ({ onSearchChange }) => {
  return (
    <div>
      <input
        className="border border-white rounded-xl px-5 py-1 focus:border-white focus:outline-none bg-white text-black"
        type="text"
        placeholder="🔎 cari catatan"
        onChange={onSearchChange}
      ></input>
    </div>
  );
};
export default SearchNavbar;
