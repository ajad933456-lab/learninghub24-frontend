'use client'

export const dynamic = 'force-dynamic';


import { useEffect, useState } from 'react';
import { IconLoader2, IconPlus, IconX } from '@tabler/icons-react';
import { Button } from '@/components/ui/button';
import { SubjectPicker } from '@/components/ui/subject-picker';
import { subjectApi, teacherApi } from '@/lib/api';
import { useAuth } from '@/contexts/AuthContext';
import type { SubjectCatalog, TeacherProfile } from '@/lib/types';

const MODES = ['online', 'offline', 'both'] as const;

export default function TeacherProfilePage() {
  const { refreshUser } = useAuth();
  const [catalog, setCatalog] = useState<Record<string, string[]>>({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState('');

  const [subjectsTaught, setSubjectsTaught] = useState<Record<string, string[]>>({});
  const [qualifications, setQualifications] = useState<string[]>(['']);
  const [experienceYears, setExperienceYears] = useState('');
  const [teachingMode, setTeachingMode] = useState<'online' | 'offline' | 'both'>('online');
  const [city, setCity] = useState('');
  const [bio, setBio] = useState('');
  const [hourlyRate, setHourlyRate] = useState('');

  useEffect(() => {
    Promise.all([subjectApi.catalog(), teacherApi.getProfile()])
      .then(([catRes, profRes]) => {
        setCatalog((catRes.data as SubjectCatalog).catalog);
        const p = profRes.data as { profile: TeacherProfile };
        if (p?.profile) {
          const prof = p.profile;
          setSubjectsTaught(prof.subjectsTaught ?? {});
          setQualifications(prof.qualifications?.length ? prof.qualifications : ['']);
          setExperienceYears(String(prof.experienceYears ?? ''));
          setTeachingMode(prof.teachingMode ?? 'online');
          setCity(prof.city ?? '');
          setBio(prof.bio ?? '');
          setHourlyRate(String(prof.hourlyRate ?? ''));
        }
      }).catch(() => {}).finally(() => setLoading(false));
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError('');
    try {
      await teacherApi.upsertProfile({
        subjectsTaught,
        qualifications: qualifications.filter(Boolean),
        experienceYears: Number(experienceYears) || 0,
        teachingMode,
        city,
        bio,
        hourlyRate: Number(hourlyRate) || 0,
      });
      await refreshUser();
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Failed to save');
    } finally {
      setSaving(false);
    }
  }

  if (loading) return <div className="flex justify-center py-16"><IconLoader2 className="animate-spin text-primary" size={28} /></div>;

  return (
    <div className="max-w-2xl space-y-5">
      <h2 className="text-xl font-bold text-foreground">Edit Teacher Profile</h2>
      <form onSubmit={handleSubmit} className="space-y-6 rounded-xl border border-border bg-card p-6" id="form-teacher-profile">
        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground">Classes & subjects you teach</label>
          <SubjectPicker catalog={catalog} value={subjectsTaught} onChange={setSubjectsTaught} />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground">Qualifications</label>
          {qualifications.map((q, i) => (
            <div key={i} className="flex gap-2">
              <input type="text" value={q} onChange={(e) => {
                const next = [...qualifications]; next[i] = e.target.value; setQualifications(next);
              }}
                placeholder="e.g. B.Tech IIT Delhi"
                className="flex-1 h-10 rounded-lg border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" />
              {qualifications.length > 1 && (
                <button type="button" onClick={() => setQualifications(qualifications.filter((_, idx) => idx !== i))}
                  className="flex h-10 w-10 items-center justify-center rounded-lg border border-border text-muted-foreground hover:text-destructive transition-colors">
                  <IconX size={15} />
                </button>
              )}
            </div>
          ))}
          <button type="button" onClick={() => setQualifications([...qualifications, ''])}
            className="flex items-center gap-1.5 text-sm text-primary hover:underline">
            <IconPlus size={14} /> Add qualification
          </button>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label htmlFor="t-exp" className="text-sm font-medium text-foreground">Years of experience</label>
            <input id="t-exp" type="number" min="0" value={experienceYears} onChange={(e) => setExperienceYears(e.target.value)}
              className="flex h-10 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" />
          </div>
          <div className="space-y-1.5">
            <label htmlFor="t-mode" className="text-sm font-medium text-foreground">Teaching mode</label>
            <select id="t-mode" value={teachingMode} onChange={(e) => setTeachingMode(e.target.value as typeof teachingMode)}
              className="flex h-10 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
              {MODES.map((m) => <option key={m} value={m}>{m.charAt(0).toUpperCase() + m.slice(1)}</option>)}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label htmlFor="t-city" className="text-sm font-medium text-foreground">City</label>
            <input id="t-city" type="text" required value={city} onChange={(e) => setCity(e.target.value)}
              className="flex h-10 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" />
          </div>
          <div className="space-y-1.5">
            <label htmlFor="t-rate" className="text-sm font-medium text-foreground">Hourly rate (₹)</label>
            <input id="t-rate" type="number" min="0" value={hourlyRate} onChange={(e) => setHourlyRate(e.target.value)}
              className="flex h-10 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" />
          </div>
        </div>

        <div className="space-y-1.5">
          <label htmlFor="t-bio" className="text-sm font-medium text-foreground">Bio</label>
          <textarea id="t-bio" rows={4} value={bio} onChange={(e) => setBio(e.target.value)}
            className="flex w-full rounded-lg border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring resize-none" />
        </div>

        {error && <p className="text-sm text-destructive bg-destructive/10 border border-destructive/20 rounded-lg px-3 py-2">{error}</p>}
        {saved && <p className="text-sm text-green-700 bg-green-50 border border-green-200 rounded-lg px-3 py-2">✓ Profile saved & re-submitted for review!</p>}

        <Button type="submit" className="w-full bg-primary text-primary-foreground hover:bg-primary/90" disabled={saving} id="btn-save-teacher-profile">
          {saving && <IconLoader2 size={16} className="animate-spin mr-2" />}
          Save & re-submit for review
        </Button>
      </form>
    </div>
  );
}
