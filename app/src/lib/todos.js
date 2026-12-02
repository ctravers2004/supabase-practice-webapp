import { supabase } from './supabase.js'

// Where the todos are kept: the `todos` table in the Supabase database.
//
// The app never sends `user_id`. The database fills it in with the id of the
// person making the request, and its row level security rules make sure
// everyone only ever sees and changes their own rows.

export async function listTodos() {
  const { data, error } = await supabase
    .from('todos')
    .select('*')
    .order('created_at', { ascending: true })
  if (error) throw error
  return data
}

export async function addTodo(title) {
  const { data, error } = await supabase
    .from('todos')
    .insert({ title })
    .select()
    .single()
  if (error) throw error
  return data
}

export async function updateTodo(id, changes) {
  const { error } = await supabase.from('todos').update(changes).eq('id', id)
  if (error) throw error
}

export async function deleteTodo(id) {
  const { error } = await supabase.from('todos').delete().eq('id', id)
  if (error) throw error
}
