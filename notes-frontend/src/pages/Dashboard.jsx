import { useEffect, useState } from "react";
import API from "../services/api";

function Dashboard() {
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [editId, setEditId] = useState(null);
  const [search, setSearch] = useState("");

  const getNotes = async () => {
    const response = await API.get(`/notes?search=${search}`);
    setNotes(response.data.notes);
  };

  useEffect(() => {
    getNotes();
  }, [search]);

  const addNote = async (e) => {
    e.preventDefault();

    await API.post("/notes", {
      title: title,
      content: content,
    });

    setTitle("");
    setContent("");

    getNotes();
  };

  const deleteNote = async (id) => {
    await API.delete(`/notes/${id}`);
    getNotes();
  };

  const updateNote = async (e) => {
    e.preventDefault();

    await API.put(`/notes/${editId}`, {
      title: title,
      content: content,
    });

    setTitle("");
    setContent("");
    setEditId(null);

    getNotes();
  };

  const editNote = (note) => {
    setTitle(note.title);
    setContent(note.content);
    setEditId(note.id);
  };

  return (
    <div className="container">
      <div className="header">
        <h1>📝 Notes Dashboard</h1>
        <p>Manage your notes easily</p>
      </div>

      <input
        className="input"
        type="text"
        placeholder="🔍 Search notes..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <form onSubmit={editId ? updateNote : addNote}>
        <input
          className="input"
          type="text"
          placeholder="Judul catatan"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          placeholder="Isi catatan"
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />

        <button className="btn btn-add" type="submit">
          {editId ? "Update Catatan" : "Tambah Catatan"}
        </button>
      </form>

      {notes.map((note) => (
        <div className="note-card" key={note.id}>
          <div className="note-title">📌 {note.title}</div>

          <p>{note.content}</p>

          <div className="note-date">
            {new Date(note.created_at).toLocaleDateString()}
          </div>

          <div className="actions">
            <button className="btn btn-edit" onClick={() => editNote(note)}>
              Edit
            </button>

            <button
              className="btn btn-delete"
              onClick={() => deleteNote(note.id)}
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Dashboard;
