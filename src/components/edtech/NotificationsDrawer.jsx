import { AnimatePresence, motion } from 'motion/react';
import { Bell, Check } from 'lucide-react';
import { useState } from 'react';
import { useLearning } from '../../context/LearningContext.jsx';

export function NotificationsDrawer() {
  const { state, markNotificationRead, markAllNotificationsRead } = useLearning();
  const [open, setOpen] = useState(false);

  const unreadCount = state.notifications.filter((n) => !n.read).length;

  return (
    <div className="edtech-notif-wrap">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="edtech-subnav-btn relative"
        aria-label="Announcements and notifications"
        aria-expanded={open}
      >
        <Bell size={15} />
        <span className="hidden sm:inline">Alerts</span>
        {unreadCount > 0 && (
          <span className="edtech-notif-badge tabular-nums">{unreadCount}</span>
        )}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.98 }}
            transition={{ duration: 0.16 }}
            className="edtech-notif-popover"
          >
            <div className="flex items-center justify-between mb-2 pb-2 border-b" style={{ borderColor: 'var(--border)' }}>
              <span className="font-bold text-xs" style={{ color: 'var(--heading)' }}>
                Announcements & Notifications
              </span>
              {unreadCount > 0 && (
                <button
                  type="button"
                  onClick={markAllNotificationsRead}
                  className="text-xs font-bold bg-transparent border-none p-0 cursor-pointer inline-flex items-center gap-1"
                  style={{ color: 'var(--accent)' }}
                >
                  <Check size={12} />
                  Mark all read
                </button>
              )}
            </div>

            <div className="space-y-2 max-h-72 overflow-y-auto">
              {state.notifications.map((notif) => (
                <button
                  key={notif.id}
                  type="button"
                  onClick={() => markNotificationRead(notif.id)}
                  className="w-full text-left p-2.5 rounded border text-xs cursor-pointer transition-colors"
                  style={{
                    borderColor: notif.read ? 'var(--border-subtle)' : 'var(--accent)',
                    background: notif.read ? 'var(--page-bg)' : 'var(--success-bg)',
                    color: 'var(--text)',
                  }}
                >
                  <div className="font-bold flex items-center justify-between gap-2">
                    <span>{notif.title}</span>
                    <span className="text-[11px] font-normal" style={{ color: 'var(--muted)' }}>
                      {notif.time}
                    </span>
                  </div>
                  <div className="mt-1 opacity-90">{notif.body}</div>
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
