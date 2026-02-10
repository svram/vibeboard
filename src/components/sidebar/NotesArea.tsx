"use client";

import { useState } from "react";
import { Note } from "@/types";

interface NotesAreaProps {
  notes: Note[];
  onAdd: (title: string, content: string) => void;
  onUpdate: (id: string, updates: Partial<Pick<Note, "title" | "content">>) => void;
  onDelete: (id: string) => void;
}

export function NotesArea({ notes, onAdd, onUpdate, onDelete }: NotesAreaProps) {
  const [isAdding, setIsAdding] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [newContent, setNewContent] = useState("");

  const handleAdd = () => {
    if (!newContent.trim() && !newTitle.trim()) return;
    onAdd(newTitle, newContent);
    setNewTitle("");
    setNewContent("");
    setIsAdding(false);
  };

  return (
    <div className="flex flex-col h-full">
      <div className="flex-1 overflow-y-auto space-y-2 mb-3">
        {notes.length === 0 && !isAdding && (
          <div className="flex flex-col items-center justify-center py-8 text-text-muted">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className="mb-3 opacity-40">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
              <polyline points="14 2 14 8 20 8" />
              <line x1="16" y1="13" x2="8" y2="13" />
              <line x1="16" y1="17" x2="8" y2="17" />
            </svg>
            <p className="text-[13px] opacity-60">No notes yet</p>
            <p className="text-[11px] mt-1 opacity-40">Capture your thoughts</p>
          </div>
        )}
        {isAdding && (
          <div className="animate-fade-in-up bg-surface-raised border border-accent rounded-xl p-3.5">
            <input
              autoFocus
              type="text"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              placeholder="Title"
              className="w-full text-sm font-medium bg-transparent text-text-primary placeholder:text-text-muted focus:outline-none mb-2"
            />
            <textarea
              value={newContent}
              onChange={(e) => setNewContent(e.target.value)}
              placeholder="Write your note..."
              rows={4}
              className="w-full text-[13px] bg-transparent text-text-secondary placeholder:text-text-muted focus:outline-none resize-none leading-relaxed"
            />
            <div className="flex gap-2 mt-2">
              <button
                onClick={handleAdd}
                className="px-3.5 py-1.5 text-xs font-medium bg-accent text-white rounded-md hover:bg-accent-hover transition-colors"
              >
                Save
              </button>
              <button
                onClick={() => {
                  setNewTitle("");
                  setNewContent("");
                  setIsAdding(false);
                }}
                className="px-3 py-1.5 text-xs text-text-muted hover:text-text-secondary transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        )}
        {notes.map((note) => (
          <NoteCard
            key={note.id}
            note={note}
            onUpdate={onUpdate}
            onDelete={onDelete}
          />
        ))}
      </div>
      {!isAdding && (
        <button
          onClick={() => setIsAdding(true)}
          className="w-full py-2.5 text-[13px] text-text-muted hover:text-accent hover:bg-accent-subtle rounded-lg transition-all duration-200 flex items-center justify-center gap-2"
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
          New note
        </button>
      )}
    </div>
  );
}

function NoteCard({
  note,
  onUpdate,
  onDelete,
}: {
  note: Note;
  onUpdate: (id: string, updates: Partial<Pick<Note, "title" | "content">>) => void;
  onDelete: (id: string) => void;
}) {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(note.title);
  const [editContent, setEditContent] = useState(note.content);

  const handleSave = () => {
    onUpdate(note.id, {
      title: editTitle.trim() || "Untitled",
      content: editContent.trim(),
    });
    setIsEditing(false);
  };

  return (
    <div className="group card-lift bg-surface-raised border border-border-default rounded-xl p-3.5">
      {isEditing ? (
        <div className="animate-fade-in">
          <input
            autoFocus
            type="text"
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
            className="w-full text-sm font-medium bg-transparent text-text-primary focus:outline-none mb-1"
          />
          <textarea
            value={editContent}
            onChange={(e) => setEditContent(e.target.value)}
            rows={4}
            className="w-full text-[13px] bg-transparent text-text-secondary focus:outline-none resize-none leading-relaxed"
          />
          <div className="flex gap-2 mt-2">
            <button
              onClick={handleSave}
              className="px-3 py-1.5 text-xs font-medium bg-accent text-white rounded-md hover:bg-accent-hover transition-colors"
            >
              Save
            </button>
            <button
              onClick={() => {
                setEditTitle(note.title);
                setEditContent(note.content);
                setIsEditing(false);
              }}
              className="px-3 py-1.5 text-xs text-text-muted hover:text-text-secondary transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>
      ) : (
        <div>
          <div className="flex items-start justify-between gap-2">
            <h3
              className="text-[13px] font-medium text-text-primary cursor-pointer leading-snug"
              onClick={() => setIsEditing(true)}
            >
              {note.title}
            </h3>
            <button
              onClick={() => onDelete(note.id)}
              className="shrink-0 p-1 rounded-md text-text-muted opacity-0 group-hover:opacity-100 hover:text-danger transition-all"
              aria-label="Delete note"
            >
              <svg
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          </div>
          {note.content && (
            <p
              className="mt-1.5 text-xs text-text-muted leading-relaxed line-clamp-3 cursor-pointer"
              onClick={() => setIsEditing(true)}
            >
              {note.content}
            </p>
          )}
          <p className="mt-2.5 text-[10px] font-mono text-text-muted opacity-50">
            {new Date(note.updatedAt).toLocaleDateString()}
          </p>
        </div>
      )}
    </div>
  );
}
