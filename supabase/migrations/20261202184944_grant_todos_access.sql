-- Signed-in people may use the todos table. What rows they can actually see
-- or change is still decided by the row level security policies.
grant select, insert, update, delete on table public.todos to authenticated;
