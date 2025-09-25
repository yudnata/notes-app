import React from 'react';
import ArticleCatatan from '../../cardCatatan/ArticleCatatan';

const ListCatatan = ({ notes, onDelete, onArchive }) => {
  return (
    <div className="bg-slate-50 mx-20 rounded-2xl shadow-md pb-7 mb-7">
      <h2 className="text-2xl font-bold pl-10 pt-5 pb-5">Catatan Aktif</h2>
      {notes.length === 0 ? (
        <p className="text-center">Tidak ada catatan</p>
      ) : (
        <div className="grid mx-4 sm:mx-10 gap-5 grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {notes.map((note) => (
            <ArticleCatatan
              key={note.id}
              {...note}
              onDelete={onDelete}
              onArchive={onArchive}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default ListCatatan;
