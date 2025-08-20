import { useState, useEffect, useRef } from "react";

const NoteForm = ({ addNote, onCancel }) => {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const titleRef = useRef(null);

  useEffect(() => {
    titleRef.current?.focus();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() && !content.trim()) return;

    addNote(title, content);
    setTitle("");
    setContent("");
    onCancel?.();
  };

  const handleCancel = () => {
    setTitle("");
    setContent("");
    onCancel?.();
  };

  return (
    <form id="noteForm" className="note-form" onSubmit={handleSubmit}>
      <input
        ref={titleRef}
        id="noteTitle"
        className="form-control"
        placeholder="Note title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <textarea
        id="noteContent"
        className="form-control"
        placeholder="Write your note..."
        value={content}
        onChange={(e) => setContent(e.target.value)}
      />
      <div className="form-actions">
        <button
          type="button"
          id="cancelBtn"
          className="btn btn--secondary"
          onClick={handleCancel}
        >
          Cancel
        </button>
        <button type="submit" className="btn btn--primary">
          Save
        </button>
      </div>
    </form>
  );
};

export default NoteForm;
