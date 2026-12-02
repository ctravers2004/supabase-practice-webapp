import { useRef, useState } from 'react'

export default function TodoItem({ todo, onToggle, onDelete, onRename }) {
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState(todo.title)
  const inputRef = useRef(null)
  const cancelRef = useRef(false)

  function startEditing() {
    cancelRef.current = false
    setDraft(todo.title)
    setEditing(true)
  }

  async function save() {
    if (!editing) return
    setEditing(false)
    if (cancelRef.current) {
      cancelRef.current = false
      return
    }
    const title = draft.trim()
    if (!title || title === todo.title) return
    await onRename(todo, title)
  }

  function handleKeyDown(e) {
    if (e.key === 'Enter') {
      e.preventDefault()
      // Leaving the box triggers onBlur, which does the saving.
      inputRef.current?.blur()
    }
    if (e.key === 'Escape') {
      cancelRef.current = true
      setDraft(todo.title)
      setEditing(false)
    }
  }

  return (
    <li className="flex items-center gap-3 px-4 py-3">
      <input
        type="checkbox"
        checked={todo.done}
        onChange={() => onToggle(todo)}
        className="size-5 accent-indigo-600"
      />
      {editing ? (
        <input
          ref={inputRef}
          autoFocus
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={handleKeyDown}
          onBlur={save}
          aria-label={`Edit ${todo.title}`}
          className="flex-1 rounded border border-indigo-400 px-2 py-1 focus:outline-none"
        />
      ) : (
        <span
          onDoubleClick={startEditing}
          title="Double-click to edit"
          className={`flex-1 ${todo.done ? 'text-slate-400 line-through' : 'text-slate-800'}`}
        >
          {todo.title}
        </span>
      )}
      <button
        onClick={() => onDelete(todo)}
        className="text-sm text-slate-400 hover:text-red-600"
        aria-label={`Delete ${todo.title}`}
      >
        Delete
      </button>
    </li>
  )
}
