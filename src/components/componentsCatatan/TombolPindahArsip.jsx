import React from 'react';

const TombolPindahArsip = ({ id, onArchive }) => {
  return (
    <button
      className="border mt-5 px-2 py-2 rounded-md bg-orange-500 text-white font-medium transition duration-300 hover:scale-105"
      onClick={() => onArchive(id)}
    >
      Pindahkan
    </button>
  );
};

export default TombolPindahArsip;
