import React from 'react';
import Navbar from './components/ui/navbar/Navbar';
import TambahCatatan from './components/ui/tambahCatatan/TambahCatatan';
import ListCatatan from './components/ui/listCatatan/ListCatatan';
import ListArsipCatatan from './components/ui/listArsipCatatan/ListArsipCatatan';
import { getInitialData } from './utils';

class NotesApp extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      notes: getInitialData(),
      searchQuery: '',
    };

    this.onDeleteHandler = this.onDeleteHandler.bind(this);
    this.onAddNoteHandler = this.onAddNoteHandler.bind(this);
    this.onArchiveHandler = this.onArchiveHandler.bind(this);
    this.onSearchChangeHandler = this.onSearchChangeHandler.bind(this);
  }

  onDeleteHandler(id) {
    const notes = this.state.notes.filter((note) => note.id !== id);
    this.setState({ notes });
  }

  onArchiveHandler(id) {
    const notes = this.state.notes.map((note) =>
      note.id === id ? { ...note, archived: !note.archived } : note
    );
    this.setState({ notes });
  }

  onAddNoteHandler({ title, body }) {
    this.setState((prevState) => {
      return {
        notes: [
          ...prevState.notes,
          {
            id: +new Date(),
            title,
            body,
            createdAt: new Date().toISOString(),
            archived: false,
          },
        ],
      };
    });
  }

  onSearchChangeHandler(event) {
    this.setState({ searchQuery: event.target.value });
  }

  render() {
    const activeNotes = this.state.notes.filter(
      (note) =>
        !note.archived && note.title.toLowerCase().includes(this.state.searchQuery.toLowerCase())
    );

    const archivedNotes = this.state.notes.filter(
      (note) =>
        note.archived && note.title.toLowerCase().includes(this.state.searchQuery.toLowerCase())
    );

    return (
      <>
        <header>
          <Navbar onSearchChange={this.onSearchChangeHandler} />
        </header>
        <main className="mt-25">
          <TambahCatatan addNote={this.onAddNoteHandler} />
          <ListCatatan
            notes={activeNotes}
            onDelete={this.onDeleteHandler}
            onArchive={this.onArchiveHandler}
          />
          <ListArsipCatatan
            notes={archivedNotes}
            onDelete={this.onDeleteHandler}
            onArchive={this.onArchiveHandler}
          />
        </main>
      </>
    );
  }
}

export default NotesApp;
