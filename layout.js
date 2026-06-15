'use client';
import { useState, useEffect } from 'react';
import { createClient } from '../lib/supabase';
import Login from '../components/Login';
import Dashboard from '../components/AppShell';

export default function Home() {
  const [supabase] = useState(() => createClient());
  const [session, setSession] = useState(undefined); // undefined = cargando

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => setSession(data.session));
    const { data: sub } = supabase.auth.onAuthStateChange((_e, s) => setSession(s));
    return () => sub.subscription.unsubscribe();
  }, [supabase]);

  if (session === undefined) {
    return (
      <div className="loading">
        <div className="spin" />
        Cargando…
      </div>
    );
  }

  if (!session) return <Login supabase={supabase} />;
  return <Dashboard supabase={supabase} session={session} />;
}
