import React from 'react';
import LogoNavbar from './LogoNavbar';
import SearchNavbar from './SearchNavbar';

const Navbar = ({ onSearchChange }) => {
  return (
    <div className="fixed top-0 left-0 right-0 z-50 flex bg-orange-300 justify-between px-20 py-5 text-white shadow-md items-center">
      <LogoNavbar />
      <SearchNavbar onSearchChange={onSearchChange} />
    </div>
  );
};

export default Navbar;
