import { Navigate, Routes, Route } from 'react-router-dom'
import TodosPage from './pages/TodosPage.jsx'
import SignInPage from './pages/SignInPage.jsx'
import SignUpPage from './pages/SignUpPage.jsx'
import { useUser } from './lib/auth.jsx'

// One page per address:
//   /          the todo list (only when signed in)
//   /signin    sign in
//   /signup    create an account
export default function App() {
  const user = useUser()

  // Still checking whether someone is signed in: show nothing for a moment.
  if (user === undefined) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-100">
        <p className="text-slate-500">Loading…</p>
      </main>
    )
  }

  return (
    <Routes>
      <Route path="/" element={user ? <TodosPage /> : <Navigate to="/signin" replace />} />
      <Route path="/signin" element={user ? <Navigate to="/" replace /> : <SignInPage />} />
      <Route path="/signup" element={user ? <Navigate to="/" replace /> : <SignUpPage />} />
    </Routes>
  )
}
