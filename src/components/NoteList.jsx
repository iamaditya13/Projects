import EmptyState from "./EmptyState.jsx";
import NoteItem from "./NoteItem.jsx";

export default function NoteList({ notes, onDelete }) {
if (!notes.length) return <EmptyState />;
return (
<section className="grid">
{notes.map(note => (
<NoteItem
key={note.id}
note={note}
onDelete={() => onDelete(note.id)}
/>
))}
</section>
);
}




