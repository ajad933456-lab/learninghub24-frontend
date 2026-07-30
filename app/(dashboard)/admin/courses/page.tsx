'use client'

export const dynamic = 'force-dynamic';


import { useEffect, useState } from 'react';
import { IconLoader2, IconTrash } from '@tabler/icons-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { adminApi } from '@/lib/api';
import type { Course, User } from '@/lib/types';

export default function AdminCoursesPage() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  useEffect(() => {
    adminApi.courses().then((res) => {
      setCourses((res.data as { courses: Course[] }).courses ?? []);
    }).finally(() => setLoading(false));
  }, []);

  async function handleDelete(id: string) {
    if (!confirm('Delete this course?')) return;
    setDeletingId(id);
    try {
      await adminApi.deleteCourse(id);
      setCourses((prev) => prev.filter((c) => c._id !== id));
    } finally {
      setDeletingId(null);
    }
  }

  return (
    <div className="space-y-5">
      <h2 className="text-xl font-bold text-foreground">All Courses</h2>
      {loading ? (
        <div className="flex justify-center py-16"><IconLoader2 className="animate-spin text-primary" size={28} /></div>
      ) : courses.length === 0 ? (
        <div className="rounded-xl border border-dashed border-border p-10 text-center text-muted-foreground text-sm">
          No courses yet.
        </div>
      ) : (
        <div className="rounded-xl border border-border overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-muted/40">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase">Title</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase">Teacher</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase">Subject</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase">Price</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase">Status</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border bg-card">
              {courses.map((c) => {
                const teacher = c.teacher as User;
                return (
                  <tr key={c._id} className="hover:bg-muted/20">
                    <td className="px-4 py-3 font-medium text-foreground max-w-48 truncate">{c.title}</td>
                    <td className="px-4 py-3 text-muted-foreground">
                      {typeof teacher === 'object' ? teacher.fullName : '—'}
                    </td>
                    <td className="px-4 py-3"><Badge variant="secondary">{c.subject}</Badge></td>
                    <td className="px-4 py-3 text-foreground">₹{c.price}</td>
                    <td className="px-4 py-3">
                      {c.isPublished ? (
                        <span className="rounded-full border border-green-200 bg-green-100 text-green-700 px-2 py-0.5 text-xs font-medium">Published</span>
                      ) : (
                        <span className="rounded-full border border-gray-200 bg-gray-100 text-gray-600 px-2 py-0.5 text-xs font-medium">Draft</span>
                      )}
                    </td>
                    <td className="px-4 py-3">
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => handleDelete(c._id)}
                        disabled={deletingId === c._id}
                        id={`btn-del-course-admin-${c._id}`}
                        className="text-destructive hover:text-destructive hover:bg-destructive/10"
                      >
                        {deletingId === c._id ? <IconLoader2 size={13} className="animate-spin" /> : <IconTrash size={13} />}
                      </Button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
