'use client'

export const dynamic = 'force-dynamic';


import { useEffect, useState, useCallback } from 'react';
import {
  IconUsers, IconChalkboard, IconClipboardList, IconCoin,
  IconLoader2, IconRefresh,
} from '@tabler/icons-react';
import { ActivityFeedItem } from '@/components/ui/activity-feed';
import { adminApi } from '@/lib/api';
import type { AdminStats, ActivityLog } from '@/lib/types';

interface StatCard {
  label: string;
  value: number;
  icon: React.ReactNode;
  color: string;
}

export default function AdminDashboard() {
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [activities, setActivities] = useState<ActivityLog[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchData = useCallback(async () => {
    try {
      const [statsRes, activityRes] = await Promise.all([
        adminApi.stats(),
        adminApi.activity({ page: 1, limit: 20 }),
      ]);
      setStats(statsRes.data as AdminStats);
      setActivities((activityRes.data as { activities: ActivityLog[] }).activities ?? []);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
    // Poll every 30 seconds per system design
    const interval = setInterval(fetchData, 30000);
    return () => clearInterval(interval);
  }, [fetchData]);

  const cards: StatCard[] = stats
    ? [
        { label: 'Total Users', value: stats.totalUsers, icon: <IconUsers size={20} />, color: 'bg-blue-100 text-blue-600' },
        { label: 'Students', value: stats.totalStudents, icon: <IconUsers size={20} />, color: 'bg-indigo-100 text-indigo-600' },
        { label: 'Teachers', value: stats.totalTeachers, icon: <IconChalkboard size={20} />, color: 'bg-primary/10 text-primary' },
        { label: 'Pending Approval', value: stats.pendingTeachers, icon: <IconChalkboard size={20} />, color: 'bg-amber-100 text-amber-600' },
        { label: 'Open Queries', value: stats.openQueries, icon: <IconClipboardList size={20} />, color: 'bg-violet-100 text-violet-600' },
        { label: 'Total Revenue', value: stats.totalRevenue, icon: <IconCoin size={20} />, color: 'bg-green-100 text-green-600' },
      ]
    : [];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-foreground">Admin Overview</h2>
        <button
          onClick={fetchData}
          id="btn-refresh-dashboard"
          className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          <IconRefresh size={15} />
          Refresh
        </button>
      </div>

      {/* Stats grid */}
      {loading && !stats ? (
        <div className="flex justify-center py-8"><IconLoader2 className="animate-spin text-primary" size={28} /></div>
      ) : (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
          {cards.map((card) => (
            <div key={card.label} className="rounded-xl border border-border bg-card p-4 space-y-3">
              <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${card.color}`}>
                {card.icon}
              </div>
              <div>
                <p className="text-sm text-muted-foreground">{card.label}</p>
                <p className="text-2xl font-bold text-foreground">
                  {card.label === 'Total Revenue'
                    ? `₹${Math.round(card.value / 100).toLocaleString('en-IN')}`
                    : card.value.toLocaleString('en-IN')}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Activity feed */}
      <div className="rounded-xl border border-border bg-card">
        <div className="border-b border-border px-5 py-4 flex items-center justify-between">
          <h3 className="font-semibold text-foreground">Recent Activity</h3>
          <span className="text-xs text-muted-foreground">Auto-refreshes every 30s</span>
        </div>
        <div className="divide-y divide-border px-5">
          {activities.length === 0 ? (
            <p className="py-8 text-center text-sm text-muted-foreground">No activity yet.</p>
          ) : (
            activities.map((a) => <ActivityFeedItem key={a._id} activity={a} />)
          )}
        </div>
      </div>
    </div>
  );
}
