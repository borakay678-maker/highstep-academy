import { useState, useEffect } from 'react';
import { supabase } from './supabase';

export type { Role, AppUser as User } from './auth-context';

export interface Session {
  id: string;
  subject: string;
  date: string;
  time: string;
  zoomLink: string;
  mentorId: string;
  mentorName: string;
  creditsAwarded: boolean;
}

export interface LeaderboardEntry {
  id: string;
  name: string;
  tutorCredits: number;
}

export function useSessions() {
  const [sessions, setSessions] = useState<Session[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchSessions = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('sessions')
      .select('*')
      .order('date', { ascending: true });

    if (!error && data) {
      setSessions(
        data.map((s) => ({
          id: s.id,
          subject: s.subject,
          date: s.date,
          time: s.time,
          zoomLink: s.zoom_link,
          mentorId: s.mentor_id,
          mentorName: s.mentor_name,
          creditsAwarded: s.credits_awarded,
        }))
      );
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchSessions();
  }, []);

  const addSession = async (session: Omit<Session, 'id' | 'creditsAwarded'>) => {
    const { data, error } = await supabase
      .from('sessions')
      .insert({
        subject: session.subject,
        date: session.date,
        time: session.time,
        zoom_link: session.zoomLink,
        mentor_id: session.mentorId,
        mentor_name: session.mentorName,
        credits_awarded: false,
      })
      .select()
      .single();

    if (!error && data) {
      setSessions((prev) => [
        ...prev,
        {
          id: data.id,
          subject: data.subject,
          date: data.date,
          time: data.time,
          zoomLink: data.zoom_link,
          mentorId: data.mentor_id,
          mentorName: data.mentor_name,
          creditsAwarded: data.credits_awarded,
        },
      ]);

      // Award 1 Tutor Credit for every session posted
      const { data: profile } = await supabase
        .from('profiles')
        .select('tutor_credits')
        .eq('id', session.mentorId)
        .single();
      if (profile !== null && profile !== undefined) {
        await supabase
          .from('profiles')
          .update({ tutor_credits: (profile.tutor_credits ?? 0) + 1 })
          .eq('id', session.mentorId);
      }
    }
    return { error };
  };

  return { sessions, loading, addSession, refetch: fetchSessions };
}

export function useLeaderboard() {
  const [mentors, setMentors] = useState<LeaderboardEntry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase
      .from('profiles')
      .select('id, full_name, tutor_credits')
      .eq('role', 'mentor')
      .order('tutor_credits', { ascending: false })
      .then(({ data, error }) => {
        if (!error && data) {
          setMentors(
            data.map((m) => ({
              id: m.id,
              name: m.full_name,
              tutorCredits: m.tutor_credits,
            }))
          );
        }
        setLoading(false);
      });
  }, []);

  return { mentors, loading };
}
