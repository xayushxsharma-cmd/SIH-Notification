
import React from 'react';
import { Bell, FileText, Download, ExternalLink } from 'lucide-react';
import type { Notification, PdfDocument } from '../../types';
import { getIcon } from '../../utils/ui';

interface PdfCardProps {
  pdf: PdfDocument;
  onDownload: (pdf: PdfDocument) => void;
}

const PdfDocumentCard: React.FC<PdfCardProps> = ({ pdf, onDownload }) => (
  <div className="border-2 border-gray-200 rounded-lg p-5 hover:shadow-xl hover:border-purple-400 transition-all bg-gradient-to-br from-white to-purple-50 flex flex-col">
    <div className="flex items-start gap-3 mb-3">
      <div className="bg-purple-100 p-3 rounded-lg"><FileText className="w-6 h-6 text-purple-600" /></div>
      <div className="flex-1"><span className="px-2 py-1 bg-purple-100 text-purple-800 rounded text-xs font-semibold">{pdf.category}</span></div>
    </div>
    <h4 className="font-bold text-gray-800 mb-2 text-lg">{pdf.title}</h4>
    <p className="text-sm text-gray-600 mb-3 line-clamp-2 flex-grow">{pdf.description}</p>
    <div className="flex flex-wrap gap-1 mb-3">
      {pdf.tags.map((tag, idx) => <span key={idx} className="px-2 py-1 bg-gray-100 text-gray-600 rounded-full text-xs">#{tag}</span>)}
    </div>
    <div className="flex items-center justify-between text-xs text-gray-500 mb-4 pb-3 border-b border-gray-200">
      <div className="flex items-center gap-3">
        <span className="flex items-center gap-1"><FileText className="w-3 h-3" />{pdf.size}</span>
        <span className="flex items-center gap-1"><Download className="w-3 h-3" />{pdf.downloads}</span>
      </div>
      <span>{new Date(pdf.uploadDate).toLocaleDateString()}</span>
    </div>
    <button onClick={() => onDownload(pdf)} className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-3 px-4 rounded-lg font-semibold hover:from-purple-700 hover:to-pink-700 transition-all flex items-center justify-center gap-2 shadow-md hover:shadow-lg mt-auto">
      <Download className="w-5 h-5" />Download Document
    </button>
  </div>
);

interface StudentDashboardProps {
  notifications: Notification[];
  pdfDocuments: PdfDocument[];
  onNotificationClick: (notification: Notification) => void;
  onDownloadPdf: (pdf: PdfDocument) => void;
}

const StudentDashboard: React.FC<StudentDashboardProps> = ({ notifications, pdfDocuments, onNotificationClick, onDownloadPdf }) => {
  const aadhaarNotifications = notifications.filter(n => n.category === 'Educational' && n.title.toLowerCase().includes('aadhaar')).slice(0, 2);
  const dbtNotifications = notifications.filter(n => ['Scheme Update', 'Scholarship'].includes(n.category) || n.title.toLowerCase().includes('dbt')).slice(0, 2);

  return (
    <div className="max-w-7xl mx-auto p-4 sm:p-6">
      <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 rounded mb-6">
        <p className="text-sm text-yellow-800 flex items-center gap-2">
          <Bell className="w-5 h-5" />
          <strong>Click the notification bell icon (top right) to view all updates and download important documents!</strong>
        </p>
      </div>
      <div className="bg-white rounded-lg shadow-lg p-6 sm:p-8">
        <h2 className="text-3xl font-bold text-gray-800 mb-2">Welcome, Student! 👋</h2>
        <p className="text-gray-600 mb-6">Stay updated with important notifications about Aadhaar linking and DBT schemes.</p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-lg border-2 border-blue-200 shadow-md">
            <h3 className="font-bold text-lg text-blue-800">📋 Aadhaar-Linked Account</h3>
            <p className="text-gray-700 text-sm my-2">An account where your Aadhaar number is linked for identification.</p>
            <div className="space-y-2 mt-4">
              <p className="text-xs font-semibold text-blue-700 uppercase tracking-wide">Recent Updates:</p>
              {aadhaarNotifications.length > 0 ? aadhaarNotifications.map(n => (
                <div key={n.id} onClick={() => onNotificationClick(n)} className={`p-3 rounded-lg cursor-pointer transition-all hover:shadow-md ${!n.read ? 'bg-white border-2 border-blue-300' : 'bg-blue-50 border border-blue-200'}`}>
                  <div className="flex items-start gap-2">{getIcon(n.type)}
                    <div className="flex-1 min-w-0">
                      <h4 className="text-sm font-semibold text-gray-800 flex items-center gap-2">{n.title}{!n.read && <span className="w-2 h-2 bg-blue-600 rounded-full animate-pulse-fast"></span>}</h4>
                      <p className="text-xs text-blue-600 mt-1 flex items-center gap-1"><ExternalLink className="w-3 h-3" />Click to read more</p>
                    </div>
                  </div>
                </div>
              )) : <p className="text-xs text-gray-500 italic">No new Aadhaar updates</p>}
            </div>
          </div>

          <div className="bg-gradient-to-br from-indigo-50 to-indigo-100 p-6 rounded-lg border-2 border-indigo-200 shadow-md">
            <h3 className="font-bold text-lg text-indigo-800">💰 DBT-Enabled Account</h3>
            <p className="text-gray-700 text-sm my-2">An account enabled to receive Direct Benefit Transfers from government schemes.</p>
            <div className="space-y-2 mt-4">
              <p className="text-xs font-semibold text-indigo-700 uppercase tracking-wide">Recent Updates:</p>
              {dbtNotifications.length > 0 ? dbtNotifications.map(n => (
                <div key={n.id} onClick={() => onNotificationClick(n)} className={`p-3 rounded-lg cursor-pointer transition-all hover:shadow-md ${!n.read ? 'bg-white border-2 border-indigo-300' : 'bg-indigo-50 border border-indigo-200'}`}>
                  <div className="flex items-start gap-2">{getIcon(n.type)}
                    <div className="flex-1 min-w-0">
                      <h4 className="text-sm font-semibold text-gray-800 flex items-center gap-2">{n.title}{!n.read && <span className="w-2 h-2 bg-indigo-600 rounded-full animate-pulse-fast"></span>}</h4>
                      <p className="text-xs text-indigo-600 mt-1 flex items-center gap-1"><ExternalLink className="w-3 h-3" />Click to read more</p>
                    </div>
                  </div>
                </div>
              )) : <p className="text-xs text-gray-500 italic">No new DBT updates</p>}
            </div>
          </div>
        </div>

        <div id="pdf-documents-section" className="pt-6">
            <h3 className="text-2xl font-bold text-gray-800 flex items-center gap-2 mb-2"><FileText className="w-6 h-6 text-purple-600" />Important Documents & Guides</h3>
            <p className="text-gray-600 text-sm mb-6">Download official guides, forms, and documentation.</p>
            {pdfDocuments.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {pdfDocuments.map(pdf => <PdfDocumentCard key={pdf.id} pdf={pdf} onDownload={onDownloadPdf} />)}
              </div>
            ) : (
              <div className="text-center py-12 text-gray-400"><FileText className="w-16 h-16 mx-auto mb-3 opacity-50" /><p className="text-lg font-semibold">No documents available yet</p></div>
            )}
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;
