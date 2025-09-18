import { useState, useEffect } from 'react';

type AuthUser = {
  id: string;
  name?: string;
  email: string;
  phone?: string;
  role?: string;
};

export function useAuth() {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);

  const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        if (!token) {
          setUser(null);
          setLoading(false);
          return;
        }
        const res = await fetch('/api/users/me', {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (!res.ok) throw new Error('Not authenticated');
        const data = await res.json();
        setUser(data);
      } catch {
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
    // no realtime subscription here (replace with websockets if needed)
  }, [token]);

  const signIn = async (email: string, password: string) => {
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const json = await res.json();
      if (!res.ok) return { data: null, error: json };
      const { token } = json;
      localStorage.setItem('token', token);
      // fetch profile
      const profileRes = await fetch('/api/users/me', { headers: { Authorization: `Bearer ${token}` } });
      const profile = await profileRes.json();
      setUser(profile);
      return { data: json, error: null };
    } catch (err) {
      return { data: null, error: err };
    }
  };

  const signUp = async (email: string, password: string, name: string, phone: string) => {
    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password, name, phone }),
      });
      const json = await res.json();
      if (!res.ok) return { data: null, error: json };
      const { token } = json;
      localStorage.setItem('token', token);
      const profileRes = await fetch('/api/users/me', { headers: { Authorization: `Bearer ${token}` } });
      const profile = await profileRes.json();
      setUser(profile);
      return { data: json, error: null };
    } catch (err) {
      return { data: null, error: err };
    }
  };

  const signOut = async () => {
    localStorage.removeItem('token');
    setUser(null);
    return { error: null };
  };

  return {
    user,
    loading,
    signIn,
    signUp,
    signOut,
  };
}