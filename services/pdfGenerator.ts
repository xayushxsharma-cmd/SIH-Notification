
import type { Notification, PdfDocument } from '../types';

const generateAndDownloadHtml = (htmlContent: string, fileName: string, alertMessage: string) => {
  const blob = new Blob([htmlContent], { type: 'text/html' });
  const url = URL.createObjectURL(blob);
  
  const link = document.createElement('a');
  link.href = url;
  link.download = fileName;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);

  alert(alertMessage);
};

export const generateSamplePDF = (pdf: PdfDocument) => {
  const htmlContent = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8"><title>${pdf.title}</title>
      <style>
        body { font-family: Arial, sans-serif; padding: 40px; color: #333; max-width: 800px; margin: 0 auto; }
        .header { text-align: center; margin-bottom: 40px; border-bottom: 3px solid #7C3AED; padding-bottom: 20px; }
        .logo { font-size: 32px; font-weight: bold; color: #7C3AED; margin-bottom: 10px; }
        .subtitle { color: #6B7280; font-size: 14px; }
        .document-title { font-size: 28px; font-weight: bold; color: #1F2937; margin: 30px 0 20px 0; }
        .category-badge { display: inline-block; background: #F3E8FF; color: #7C3AED; padding: 8px 16px; border-radius: 20px; font-size: 14px; font-weight: bold; margin-bottom: 20px; }
        .description { background: #F9FAFB; padding: 20px; border-radius: 8px; margin: 20px 0; line-height: 1.8; }
        .info-box { border-left: 4px solid #7C3AED; background: #F9FAFB; padding: 15px 20px; margin: 20px 0; }
        .info-box strong { color: #7C3AED; }
        .tags { margin: 20px 0; }
        .tag { display: inline-block; background: #E5E7EB; color: #4B5563; padding: 6px 12px; border-radius: 12px; font-size: 12px; margin: 5px 5px 5px 0; }
        .content-section { margin: 30px 0; padding: 20px; border: 1px solid #E5E7EB; border-radius: 8px; }
        .section-title { font-size: 20px; font-weight: bold; color: #1F2937; margin-bottom: 15px; padding-bottom: 10px; border-bottom: 2px solid #E5E7EB; }
        .footer { margin-top: 50px; padding-top: 20px; border-top: 2px solid #E5E7EB; text-align: center; color: #9CA3AF; font-size: 12px; }
        ul { line-height: 1.8; } li { margin-bottom: 10px; }
      </style>
    </head>
    <body>
      <div class="header"><div class="logo">📋 Scholarship Sahayata</div><div class="subtitle">Aadhaar-DBT Awareness Portal | Ministry of Education, Government of India</div></div>
      <span class="category-badge">${pdf.category}</span><h1 class="document-title">${pdf.title}</h1>
      <div class="description"><strong>Document Description:</strong><br>${pdf.description}</div>
      <div class="tags"><strong>Tags:</strong><br>${pdf.tags.map(tag => `<span class="tag">#${tag}</span>`).join('')}</div>
      <div class="info-box"><strong>📅 Document Information:</strong><br>Published: ${new Date(pdf.uploadDate).toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })}<br>Uploaded by: ${pdf.uploadedBy}<br>Document Size: ${pdf.size}</div>
      <div class="content-section"><div class="section-title">About This Document</div><p>This is an official document from the Scholarship Sahayata portal, designed to help students understand and navigate the Aadhaar and DBT systems effectively.</p><div class="section-title">Key Points</div><ul><li><strong>Official Guide:</strong> This document provides comprehensive information approved by the Ministry of Education.</li><li><strong>Step-by-Step Instructions:</strong> Easy to follow guidance for students at all levels.</li><li><strong>Updated Information:</strong> Contains the latest policies and procedures as of ${new Date().getFullYear()}.</li><li><strong>Student Support:</strong> Designed specifically to address common questions and concerns.</li></ul></div>
      <div class="info-box"><strong>⚠️ Important Note:</strong><br>This is a sample PDF generated for demonstration purposes. In the production version, this would contain the actual detailed content, forms, and comprehensive guides related to ${pdf.category}.</div>
      <div class="footer"><p><strong>Scholarship Sahayata</strong><br>Ministry of Education, Government of India</p><p style="margin-top: 15px;">Generated on: ${new Date().toLocaleString('en-IN')}</p></div>
    </body>
    </html>`;
  generateAndDownloadHtml(htmlContent, `${pdf.title.replace(/[^a-z0-9]/gi, '_')}.html`, `✅ "${pdf.title}" downloaded successfully!\n\n📄 Open the HTML file in your browser, then use Print (Ctrl+P) → Save as PDF to convert it.`);
};

export const downloadAllNotifications = (notifications: Notification[]) => {
  const htmlContent = `
    <!DOCTYPE html><html><head><meta charset="UTF-8"><title>Scholarship Sahayata - Notifications</title>
    <style>
      body { font-family: Arial, sans-serif; padding: 40px; color: #333; }
      .header { text-align: center; margin-bottom: 30px; border-bottom: 3px solid #4F46E5; padding-bottom: 20px; }
      .header h1 { color: #4F46E5; margin: 0; font-size: 28px; }
      .header p { color: #666; margin: 5px 0; }
      .notification { border: 1px solid #E5E7EB; border-radius: 8px; padding: 20px; margin-bottom: 20px; page-break-inside: avoid; }
      .notification.unread { background: #EFF6FF; border-color: #3B82F6; }
      .notification-title { font-size: 18px; font-weight: bold; color: #1F2937; margin: 0; }
      .badge { display: inline-block; padding: 4px 12px; border-radius: 12px; font-size: 11px; font-weight: bold; margin-left: 10px; }
      .badge.high { background: #FED7AA; color: #9A3412; } .badge.medium { background: #FEF3C7; color: #92400E; } .badge.low { background: #DBEAFE; color: #1E40AF; } .badge.urgent { background: #FEE2E2; color: #991B1B; }
      .notification-message { color: #4B5563; margin: 10px 0; line-height: 1.6; }
      .notification-meta { font-size: 12px; color: #6B7280; margin-top: 10px; }
      .footer { margin-top: 40px; text-align: center; font-size: 12px; color: #9CA3AF; padding-top: 20px; border-top: 1px solid #E5E7EB; }
    </style></head>
    <body>
      <div class="header"><h1>📋 Scholarship Sahayata</h1><p>Aadhaar-DBT Awareness Portal</p><p style="font-size: 12px;">Generated on: ${new Date().toLocaleString('en-IN')}</p></div>
      ${notifications.map(n => `
        <div class="notification ${!n.read ? 'unread' : ''}">
          <h3 class="notification-title">${n.title}<span class="badge ${n.priority}">${n.priority.toUpperCase()}</span></h3>
          <p class="notification-message">${n.message}</p>
          <div class="notification-meta"><strong>Category:</strong> ${n.category} | <strong>Audience:</strong> ${n.targetAudience} | <strong>Date:</strong> ${new Date(n.timestamp).toLocaleDateString('en-IN')}</div>
        </div>
      `).join('')}
      <div class="footer"><p><strong>Scholarship Sahayata</strong> - Ministry of Education, Government of India</p></div>
    </body></html>`;
  generateAndDownloadHtml(htmlContent, `Scholarship_Notifications_${new Date().toISOString().split('T')[0]}.html`, `✅ Notifications downloaded successfully!\n\nOpen the HTML file and use Print (Ctrl+P) → Save as PDF.`);
};

export const downloadSingleNotification = (notification: Notification) => {
    const htmlContent = `
    <!DOCTYPE html><html><head><meta charset="UTF-8"><title>${notification.title}</title>
    <style>
      body { font-family: Arial, sans-serif; padding: 40px; color: #333; }
      .header { text-align: center; margin-bottom: 30px; border-bottom: 3px solid #4F46E5; padding-bottom: 20px; }
      .header h1 { color: #4F46E5; margin: 0; font-size: 28px; }
      .notification-card { border: 2px solid #E5E7EB; border-radius: 12px; padding: 30px; }
      .title { font-size: 24px; font-weight: bold; color: #1F2937; margin-bottom: 15px; }
      .badge { display: inline-block; padding: 6px 16px; border-radius: 12px; font-size: 12px; font-weight: bold; margin: 0 5px; }
      .badge.high { background: #FED7AA; color: #9A3412; } .badge.medium { background: #FEF3C7; color: #92400E; } .badge.low { background: #DBEAFE; color: #1E40AF; } .badge.urgent { background: #FEE2E2; color: #991B1B; }
      .message { font-size: 16px; line-height: 1.8; color: #4B5563; margin: 20px 0; }
      .details { background: #F9FAFB; padding: 20px; border-radius: 8px; margin-top: 20px; }
      .detail-row { padding: 8px 0; border-bottom: 1px solid #E5E7EB; }
      .detail-row:last-child { border-bottom: none; }
      .detail-label { font-weight: bold; display: inline-block; width: 150px; color: #6B7280; }
      .footer { margin-top: 40px; text-align: center; font-size: 12px; color: #9CA3AF; padding-top: 20px; border-top: 1px solid #E5E7EB; }
    </style></head>
    <body>
      <div class="header"><h1>📋 Scholarship Sahayata</h1></div>
      <div class="notification-card">
        <div class="title">${notification.title}</div>
        <div><span class="badge ${notification.priority}">Priority: ${notification.priority.toUpperCase()}</span><span class="badge" style="background: #E0E7FF; color: #3730A3;">${notification.type.toUpperCase()}</span></div>
        <div class="message">${notification.message}</div>
        <div class="details">
          <div class="detail-row"><span class="detail-label">Category:</span> ${notification.category}</div>
          <div class="detail-row"><span class="detail-label">Target Audience:</span> ${notification.targetAudience}</div>
          <div class="detail-row"><span class="detail-label">Date:</span> ${new Date(notification.timestamp).toLocaleString('en-IN')}</div>
          ${notification.link ? `<div class="detail-row"><span class="detail-label">Link:</span> ${notification.link}</div>` : ''}
        </div>
      </div>
      <div class="footer"><p>Generated on: ${new Date().toLocaleString('en-IN')}</p></div>
    </body></html>`;
    generateAndDownloadHtml(htmlContent, `${notification.title.replace(/[^a-z0-9]/gi, '_')}.html`, `✅ Notification downloaded!\n\nOpen the HTML file and use Print (Ctrl+P) → Save as PDF.`);
};
