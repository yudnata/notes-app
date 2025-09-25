import React from 'react';

class TambahCatatan extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      title: '',
      body: '',
      remainingChars: 50,
    };

    this.onTitleChangeEventHandler = this.onTitleChangeEventHandler.bind(this);
    this.onBodyChangeEventHandler = this.onBodyChangeEventHandler.bind(this);
    this.onSubmitEventHandler = this.onSubmitEventHandler.bind(this);
  }

  onTitleChangeEventHandler(event) {
    const title = event.target.value;
    if (title.length <= 50) {
      this.setState({
        title: title,
        remainingChars: 50 - title.length,
      });
    }
  }

  onBodyChangeEventHandler(event) {
    this.setState(() => {
      return {
        body: event.target.value,
      };
    });
  }

  onSubmitEventHandler(event) {
    event.preventDefault();
    this.props.addNote(this.state);
    this.setState({
      title: '',
      body: '',
      remainingChars: 50,
    });
  }

  render() {
    return (
      <div className="flex flex-col mx-20 bg-slate-50 shadow-md rounded-xl mb-7 px-10 py-5">
        <h2 className="font-bold text-2xl mb-4">Buat Catatan</h2>
        <form
          className="flex flex-col gap-3 w-full"
          onSubmit={this.onSubmitEventHandler}
        >
          <div className="flex justify-end">
            <p className="text-sm text-gray-500">Sisa karakter: {this.state.remainingChars}</p>
          </div>
          <input
            className="w-full border border-gray-400 rounded-md px-4 py-2 focus:outline-none focus:border-blue-500"
            type="text"
            placeholder="Ini Judul Catatan"
            value={this.state.title}
            onChange={this.onTitleChangeEventHandler}
            required
          />
          <textarea
            className="w-full border border-gray-400 rounded-md px-4 py-2 focus:outline-none focus:border-blue-500 resize-none"
            placeholder="Tuliskan Catatanmu Disini"
            rows={4}
            value={this.state.body}
            onChange={this.onBodyChangeEventHandler}
            required
          ></textarea>
          <button
            type="submit"
            className="bg-sky-500 text-white rounded-md px-4 py-2 hover:bg-blue-600 transition-colors w-full font-bold"
          >
            Buat Catatan
          </button>
        </form>
      </div>
    );
  }
}

export default TambahCatatan;
