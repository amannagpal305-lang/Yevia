'use client';

import React, { useState, useEffect } from 'react';
import { NotificationService } from '@/services/notification.service';
import { NotificationItem } from '@/lib/models';
import { useApp } from '@/lib/context/AppContext';
import { Bell, X, CheckCheck, Clock, ArrowRight, ShieldCheck, Tag, Trash2 } from 'lucide-react';
import Link from 'next/link';

interface NotificationCenterModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const NotificationCenterModal: React.FC<NotificationCenterModalProps> = ({ isOpen, onClose }) => {
  const { showToast } = useApp();
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);

  const loadNotifications = () => {
    const list = NotificationService.getNotifications();
    setNotifications(list);
  };

  useEffect(() => {
    if (isOpen) {
      loadNotifications();
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleMarkAllRead = () => {
    NotificationService.markAllAsRead();
    loadNotifications();
    showToast('All notifications marked as read', 'info');
  };

  const handleClearAll = () => {
    NotificationService.clearAll();
    loadNotifications();
    showToast('Notifications cleared', 'info');
  };

  const handleItemClick = (n: NotificationItem) => {
    NotificationService.markAsRead(n.id);
    loadNotifications();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/70 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="absolute inset-0" onClick={onClose} />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md liquid-glass border-l border-white/20 p-6 flex flex-col justify-between shadow-2xl animate-in slide-in-from-right duration-300">
          {/* Header */}
          <div className="space-y-4 shrink-0 pb-4 border-b border-white/10">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2.5">
                <div className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center text-white">
                  <Bell className="w-4 h-4 text-yevia-gold" />
                </div>
                <div>
                  <h3 className="font-bold text-base text-white">Notifications</h3>
                  <p className="text-xs text-yevia-gray-400">
                    {notifications.filter((n) => !n.isRead).length} unread updates
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-yevia-gray-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Quick Actions */}
            {notifications.length > 0 && (
              <div className="flex items-center justify-between text-xs pt-1">
                <button
                  type="button"
                  onClick={handleMarkAllRead}
                  className="text-yevia-sky hover:underline flex items-center space-x-1"
                >
                  <CheckCheck className="w-3.5 h-3.5" />
                  <span>Mark all as read</span>
                </button>
                <button
                  type="button"
                  onClick={handleClearAll}
                  className="text-yevia-gray-400 hover:text-rose-400 transition-colors flex items-center space-x-1"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Clear all</span>
                </button>
              </div>
            )}
          </div>

          {/* Notification Items List */}
          <div className="overflow-y-auto flex-1 py-4 pr-1 space-y-3">
            {notifications.length === 0 ? (
              <div className="text-center py-16 space-y-3">
                <Bell className="w-10 h-10 text-yevia-gray-600 mx-auto" />
                <div className="text-sm font-bold text-white">No notifications right now</div>
                <p className="text-xs text-yevia-gray-400 max-w-xs mx-auto">
                  Updates about your service requests, price drops, and verified provider alerts will appear here.
                </p>
              </div>
            ) : (
              notifications.map((n) => (
                <div
                  key={n.id}
                  onClick={() => handleItemClick(n)}
                  className={`p-4 rounded-2xl border transition-all cursor-pointer space-y-2 ${
                    n.isRead
                      ? 'bg-white/5 border-white/10 opacity-75'
                      : 'bg-white/10 border-white/25 shadow-md'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center space-x-2">
                      {!n.isRead && (
                        <div className="w-2 h-2 rounded-full bg-yevia-gold animate-pulse shrink-0" />
                      )}
                      <h4 className="font-bold text-xs text-white">{n.title}</h4>
                    </div>
                    <span className="text-[10px] text-yevia-gray-400 shrink-0">{n.timestamp}</span>
                  </div>

                  <p className="text-xs text-yevia-gray-300 leading-relaxed">{n.message}</p>

                  {n.requestId && (
                    <Link
                      href="/requests"
                      onClick={onClose}
                      className="inline-flex items-center space-x-1 text-[11px] font-semibold text-yevia-sky hover:underline pt-1"
                    >
                      <span>Track Request {n.requestId}</span>
                      <ArrowRight className="w-3 h-3" />
                    </Link>
                  )}
                </div>
              ))
            )}
          </div>

          {/* Footer */}
          <div className="pt-4 border-t border-white/10 shrink-0">
            <Link
              href="/requests"
              onClick={onClose}
              className="w-full py-2.5 rounded-xl bg-white text-black font-extrabold text-xs hover:bg-zinc-200 transition-all flex items-center justify-center space-x-1.5 shadow-md"
            >
              <span>View All Active Requests</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
