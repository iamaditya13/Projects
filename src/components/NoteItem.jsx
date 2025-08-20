const NoteItem = ({ note, onDelete }) => {
  const dateStr = note.dateCreated
    ? new Date(note.dateCreated).toLocaleString()
    : "";

  const content = note.content || "";
  const trimmed = content.trim();
  const wordCount = trimmed ? trimmed.split(/\s+/).length : 0;

  return (
    <article className="note-item" data-note-id={note.id}>
      <div className="note-header">
        <h3 className="note-title">{note.title}</h3>
        <button
          className="delete-btn"
          type="button"
          aria-label="Delete"
          onClick={() => onDelete(note.id)}
        >
          🗑️
        </button>
      </div>
      <p className="note-content">{content}</p>
      <div className="note-meta">
        <span className="note-date">{dateStr}</span>
        <span className="note-stats">
          {wordCount} words • {content.length} chars
        </span>
      </div>
    </article>
  );
};

export default NoteItem;
