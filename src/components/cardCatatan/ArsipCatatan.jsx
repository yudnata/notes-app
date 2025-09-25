import React from 'react';
import IsiCatatan from '../componentsCatatan/IsiCatatan';
import JudulCatatan from '../componentsCatatan/JudulCatatan';
import WaktuCatatan from '../componentsCatatan/WaktuCatatan';
import TombolPindahArsip from '../componentsCatatan/TombolPindahArsip';
import TombolHapus from '../componentsCatatan/TombolHapus';
import { showFormattedDate } from '../../utils';

const ArsipCatatan = ({ id, title, createdAt, body, onDelete, onArchive }) => {
  return (
    <div className="border border-gray-400 rounded-xl">
      <article className="flex flex-col px-5 py-2 h-full">
        <div className="flex-grow">
          <JudulCatatan title={title} />
          <WaktuCatatan createdAt={showFormattedDate(createdAt)} />
          <IsiCatatan body={body} />
        </div>
        <div className="flex gap-2 justify-end pb-2">
          <TombolHapus id={id} onDelete={onDelete} />
          <TombolPindahArsip id={id} onArchive={onArchive} />
        </div>
      </article>
    </div>
  );
};

export default ArsipCatatan;