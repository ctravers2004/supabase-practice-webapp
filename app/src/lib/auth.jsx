import { createContext, useContext, useEffect, useState } from 'react'
import { supabase } from './supabase.js'

// Signing in and out, with real Supabase accounts.
//
// The app checks its connection when it loads (getSession), then listens for
// changes (sign in, sign out, token refresh) so every page always knows who
// is signed in.

const UserContext = createContext(undefined)

export function AuthProvider({ children }) {
  // undefined while we are still checking, null when signed out,
  // the user object when signed in.
  const [user, setUser] = useState(undefined)

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setUser(data.session?.user ?? null)
    })

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null)
    })

    return () => subscription.unsubscribe()
  }, [])

  return <UserContext.Provider value={user}>{children}</UserContext.Provider>
}

export function useUser() {
  return useContext(UserContext)
}

export async function signUp(email, password) {
  const { data, error } = await supabase.auth.signUp({ email, password })
  if (error) throw error
  return data
}

export async function signIn(email, password) {
  const { error } = await supabase.auth.signInWithPassword({ email, password })
  if (error) throw error
}

export async function signOut() {
  const { error } = await supabase.auth.signOut()
  if (error) throw error
}

// Turn Supabase's error messages into something friendly to read on the page.
export function friendlyAuthError(error) {
  const message = error?.message ?? 'Something went wrong. Please try again.'

  if (message.includes('Invalid login credentials')) {
    return "That email and password don't match. Check them and try again."
  }
  if (message.includes('already registered') || message.includes('already been registered')) {
    return 'There is already an account with this email. Try signing in instead.'
  }
  if (message.includes('Password should be at least')) {
    return 'Your password needs at least 6 characters.'
  }
  if (message.includes('Unable to validate email')) {
    return 'That email address does not look right. Check it and try again.'
  }
  if (message.includes('Email not confirmed')) {
    return 'Please confirm your email address first, then sign in.'
  }
  if (message.includes('rate limit') || message.includes('For security purposes')) {
    return 'Too many tries just now. Wait a minute and try again.'
  }
  return message
}
