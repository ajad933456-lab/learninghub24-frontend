'use client';

import {
  IconUser,
  IconChalkboard,
  IconCheck,
  IconX,
  IconShoppingBag,
  IconSearch,
  IconCoin,
  IconAlertCircle,
  IconUserCheck,
  IconUserX,
} from '@tabler/icons-react';
import type { ActivityLog, ActivityType } from '@/lib/types';

const activityConfig: Record<
  ActivityType,
  { icon: React.ReactNode; color: string; bg: string }
> = {
  teacher_login: { icon: <IconChalkboard size={14} />, color: 'text-blue-600', bg: 'bg-blue-100' },
  student_login: { icon: <IconUser size={14} />, color: 'text-indigo-600', bg: 'bg-indigo-100' },
  teacher_registered: { icon: <IconChalkboard size={14} />, color: 'text-green-600', bg: 'bg-green-100' },
  student_registered: { icon: <IconUser size={14} />, color: 'text-green-600', bg: 'bg-green-100' },
  teacher_profile_submitted: { icon: <IconChalkboard size={14} />, color: 'text-amber-600', bg: 'bg-amber-100' },
  teacher_approved: { icon: <IconUserCheck size={14} />, color: 'text-emerald-600', bg: 'bg-emerald-100' },
  teacher_rejected: { icon: <IconUserX size={14} />, color: 'text-red-600', bg: 'bg-red-100' },
  query_posted: { icon: <IconSearch size={14} />, color: 'text-violet-600', bg: 'bg-violet-100' },
  query_unlocked: { icon: <IconCoin size={14} />, color: 'text-yellow-600', bg: 'bg-yellow-100' },
  payment_initiated: { icon: <IconShoppingBag size={14} />, color: 'text-sky-600', bg: 'bg-sky-100' },
  payment_success: { icon: <IconCheck size={14} />, color: 'text-emerald-600', bg: 'bg-emerald-100' },
  payment_failed: { icon: <IconX size={14} />, color: 'text-red-600', bg: 'bg-red-100' },
  plan_purchased: { icon: <IconShoppingBag size={14} />, color: 'text-emerald-600', bg: 'bg-emerald-100' },
  user_suspended: { icon: <IconAlertCircle size={14} />, color: 'text-red-600', bg: 'bg-red-100' },
  user_activated: { icon: <IconCheck size={14} />, color: 'text-green-600', bg: 'bg-green-100' },
  query_created: { icon: <IconSearch size={14} />, color: 'text-violet-600', bg: 'bg-violet-100' },
  payment_made: { icon: <IconCoin size={14} />, color: 'text-emerald-600', bg: 'bg-emerald-100' },
  credits_adjusted: { icon: <IconCoin size={14} />, color: 'text-amber-600', bg: 'bg-amber-100' },
};

function timeAgo(date: string): string {
  const seconds = Math.floor((Date.now() - new Date(date).getTime()) / 1000);
  if (seconds < 60) return 'just now';
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
}

export function ActivityFeedItem({ activity }: { activity: ActivityLog }) {
  const config = activityConfig[activity.type] ?? {
    icon: <IconUser size={14} />,
    color: 'text-muted-foreground',
    bg: 'bg-muted',
  };

  return (
    <div className="flex items-start gap-3 py-3">
      <div
        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${config.bg} ${config.color}`}
      >
        {config.icon}
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm text-foreground leading-snug">{activity.message}</p>

        <p className="text-xs text-muted-foreground mt-0.5">
          {activity.type} · {timeAgo(activity.createdAt)}
        </p>

        {/* Render Metadata if present */}
        {activity.metadata && Object.keys(activity.metadata).length > 0 && (
          <div className="mt-2 flex flex-wrap gap-1.5">
            {Object.entries(activity.metadata).map(([key, value]) => {
              // Skip null or undefined values
              if (value === null || value === undefined) return null;

              return (
                <span
                  key={key}
                  className="inline-flex items-center gap-1 text-[11px] font-mono bg-muted/60 text-muted-foreground px-2 py-0.5 rounded border border-border/40"
                >
                  <span className="font-medium text-foreground/80">{key}:</span>
                  <span>
                    {typeof value === "object"
                      ? JSON.stringify(value)
                      : String(value)}
                  </span>
                </span>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
