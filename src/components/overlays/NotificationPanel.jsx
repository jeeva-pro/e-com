import { Bell } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { notifications } from '../../data/mockData.js';
import { toggleNotifications } from '../../features/ui/uiSlice.js';
import DrawerShell from './DrawerShell.jsx';

export default function NotificationPanel() {
  const dispatch = useDispatch();
  const open = useSelector((state) => state.ui.notificationsOpen);
  return (
    <DrawerShell open={open} title="Notifications" onClose={() => dispatch(toggleNotifications())}>
      <div className="grid gap-3">
        {notifications.map((note) => (
          <div key={note.id} className="rounded-lg border border-slate-200 p-4 dark:border-slate-800">
            <div className="flex gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-lg bg-brand-50 text-brand-600 dark:bg-brand-500/15 dark:text-brand-100"><Bell size={17} /></span>
              <span>
                <strong className="block text-sm">{note.title}</strong>
                <small className="text-slate-500 dark:text-slate-400">{note.text}</small>
                <small className="mt-1 block text-xs text-slate-400">{note.time}</small>
              </span>
            </div>
          </div>
        ))}
      </div>
    </DrawerShell>
  );
}
