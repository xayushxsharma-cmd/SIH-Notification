
import React from 'react';
import { X, Download, Bell, FileText } from 'lucide-react';
import type { Notification, PdfDocument } from '../types';
import { getIcon, getCategoryIcon, getPriorityColor, formatTime } from '../utils/ui';

interface NotificationPanelProps {
  isOpen: boolean;
  onClose: () => void;
  notifications: Notification[];
  pdfDocuments: PdfDocument[];
  unreadCount: number;
  onMarkAllAsRead: () => void;
  onNotificationClick: (notification: Notification) => void;
  onPdfNotificationClick: (pdf: PdfDocument) => void;
  onDownloadAll: () => void;
  onDownloadSingle: (notification: Notification) => void;
  onDownloadPdf: (pdf: PdfDocument) => void;
}

const NotificationPanel: React.FC<NotificationPanelProps> = ({
  isOpen,
  onClose,
  notifications,
  pdfDocuments,
  unreadCount,
  onMarkAllAsRead,
  onNotificationClick,
  onPdfNotificationClick,
  onDownloadAll,
  onDownloadSingle,
  onDownloadPdf,
}) => {
  if (!isOpen) return null;

  const recentPdfs = pdfDocuments.filter(pdf => {
    const uploadDate = new Date(pdf.uploadDate);
    const daysDiff = (new Date().getTime() - uploadDate.getTime()) / (1000 * 60 * 60 * 24);
    return daysDiff <= 7;
  });

  return (
    <div className="fixed right-4 sm:right-6 top-20 w-full max-w-sm bg-white rounded-lg shadow-2xl border border-gray-200 z-50 max-h-[calc(100vh-100px)] flex flex-col overflow-hidden">
      <div className="p-4 border-b border-gray-200 flex items-center justify-between bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-t-lg">
        <div>
          <h3 className="font-bold text-lg">Notifications</h3>
          <p className="text-sm text-blue-100">{unreadCount > 0 ? `${unreadCount} unread` : 'All caught up!'}</p>
        </div>
        <div className="flex items-center gap-2">
          {unreadCount > 0 && (
            <button onClick={onMarkAllAsRead} className="text-xs bg-white bg-opacity-20 hover:bg-opacity-30 px-3 py-1 rounded-full transition-colors">Mark all read</button>
          )}
          <button onClick={onClose} className="p-1 hover:bg-white hover:bg-opacity-20 rounded-full transition-colors"><X className="w-5 h-5" /></button>
        </div>
      </div>

      <div className="overflow-y-auto flex-1">
        {notifications.length === 0 && recentPdfs.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-12 text-gray-400"><Bell className="w-16 h-16 mb-3 opacity-50" /><p className="text-lg font-semibold">No notifications</p></div>
        ) : (
          <div className="divide-y divide-gray-100">
            {notifications.map(n => (
              <div key={`notif-${n.id}`} onClick={() => onNotificationClick(n)} className={`p-4 hover:bg-gray-50 transition-colors cursor-pointer ${!n.read ? 'bg-blue-50' : ''}`}>
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0 mt-1">{getIcon(n.type)}</div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <h4 className={`font-semibold text-sm ${!n.read ? 'text-gray-900' : 'text-gray-700'}`}>{n.title}</h4>
                      {!n.read && <span className="w-2 h-2 bg-blue-600 rounded-full flex-shrink-0 mt-1"></span>}
                    </div>
                    <p className="text-sm text-gray-600 mb-2 line-clamp-2">{n.message}</p>
                    <div className="flex items-center justify-between text-xs text-gray-500">
                      <div className="flex items-center gap-1">{getCategoryIcon(n.category)}<span>{n.category}</span></div>
                      <span>{formatTime(n.timestamp)}</span>
                    </div>
                    <div className="mt-2 flex items-center gap-2">
                      <span className={`px-2 py-1 rounded-full text-xs font-semibold border ${getPriorityColor(n.priority)}`}>{n.priority}</span>
                      <button onClick={(e) => { e.stopPropagation(); onDownloadSingle(n); }} className="flex items-center gap-1 px-3 py-1 bg-blue-600 text-white rounded-full text-xs hover:bg-blue-700 transition-colors shadow-sm"><Download className="w-3 h-3" />Download</button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
            {recentPdfs.map(pdf => (
              <div key={`pdf-${pdf.id}`} onClick={() => onPdfNotificationClick(pdf)} className={`p-4 hover:bg-gray-50 transition-colors cursor-pointer ${!pdf.viewed ? 'bg-purple-50' : ''}`}>
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0 mt-1"><FileText className="w-5 h-5 text-purple-600" /></div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <h4 className={`font-semibold text-sm ${!pdf.viewed ? 'text-gray-900' : 'text-gray-700'}`}>📄 New Document: {pdf.title}</h4>
                      {!pdf.viewed && <span className="w-2 h-2 bg-purple-600 rounded-full flex-shrink-0 mt-1 animate-pulse-fast"></span>}
                    </div>
                    <p className="text-sm text-gray-600 mb-2 line-clamp-2">{pdf.description}</p>
                    <div className="flex items-center justify-between text-xs text-gray-500">
                      <div className="flex items-center gap-1"><FileText className="w-3 h-3" /><span>{pdf.category}</span></div>
                      <span>{formatTime(pdf.uploadDate)}</span>
                    </div>
                     <div className="mt-2 flex items-center gap-2">
                      <span className="px-2 py-1 rounded-full text-xs font-semibold bg-purple-100 text-purple-800 border border-purple-300">{pdf.size}</span>
                      <button onClick={(e) => { e.stopPropagation(); onDownloadPdf(pdf); }} className="flex items-center gap-1 px-3 py-1 bg-purple-600 text-white rounded-full text-xs hover:bg-purple-700 transition-colors shadow-sm"><Download className="w-3 h-3" />Download</button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="p-3 border-t border-gray-200 bg-gray-50 rounded-b-lg">
        <button onClick={onDownloadAll} className="w-full text-center text-sm text-blue-600 font-semibold hover:text-blue-700 transition-colors flex items-center justify-center gap-2 py-2">
          <Download className="w-4 h-4" />Download All as HTML
        </button>
      </div>
    </div>
  );
};

export default NotificationPanel;
