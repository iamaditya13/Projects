import { useState, useEffect, useMemo } from "react"
import Header from "./components/Header";
import NoteForm from "./components/NoteForm";
import NoteList from "./components/NoteList";
import Toast from "./components/Toast";

const STORAGE_KEY = "notes";

const safeLoadNotes = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.map((n) => ({
      id: n?.id ?? Date.now() + Math.random(),
      title: n?.title ?? "",
      content: n?.content ?? "",
      dateCreated: n?.dateCreated ?? new Date().toISOString(),
    }));
  } catch {
    return [];
  }
};

const App =() => {
  const [notes, setNotes] = useState(safeLoadNotes);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [toast, setToast] = useState(null);

  const showToast = (message, type = "info") => {
    setToast({ message, type });
  };

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
    } catch {
      // ignore storage errors (quota/privacy)
    }
  }, [notes]);
  const addNote = (title, content) => {
    const t = title.trim();
    const c = content.trim();
    if (!t && !c) {
      showToast("Please fill in title or content", "error");
      return;
    }
    setNotes((prev) => [
      {
        id: Date.now(),
        title: t,
        content: c,
        dateCreated: new Date().toISOString(),
      },
      ...prev,
    ]);
    showToast("Note added successfully!", "success");
  };

  const deleteNote = (id) => {
    setNotes(notes.filter((note) => note.id !== id));
    showToast("Note deleted successfully!", "success");
  };

  const filteredNotes = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return notes;
    return notes.filter(
      (note) =>
        (note.title || "").toLowerCase().includes(q) ||
        (note.content || "").toLowerCase().includes(q)
    );
  }, [notes, search]);

return (
  <div className="app-container">
    <Header search={search} setSearch={setSearch} />

    <main className="main-content">
      <div className="content-wrapper">
        {!showForm && (
          <button
            id="addNoteBtn"
            className="add-note-btn"
            type="button"
            onClick={() => setShowForm(true)}
          >
            <span className="add-icon">＋</span>
            Add Note
          </button>
        )}

        {showForm && (
          <div id="noteFormContainer" className="note-form-container show">
            <NoteForm
              addNote={(title, content) => {
                addNote(title, content);
                setShowForm(false);
              }}
              onCancel={() => setShowForm(false)}
            />
          </div>
        )}

        <section className="notes-section">
          <NoteList notes={filteredNotes} onDelete={deleteNote} />
        </section>
      </div>
    </main>

    {toast && (
      <Toast
        message={toast.message}
        type={toast.type}
        onClose={() => setToast(null)}
        duration={2000}
      />
    )}

  </div>
);
};

export default App;