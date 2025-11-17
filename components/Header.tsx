
import React from 'react';
import { Bell } from 'lucide-react';
import type { UserRole } from '../types';

interface HeaderProps {
  userRole: UserRole;
  isAuthenticated: boolean;
  unreadCount: number;
  onUserRoleChange: (role: UserRole) => void;
  onAttemptGovernmentAccess: () => void;
  onLogout: () => void;
  onToggleNotifications: () => void;
}

const Header: React.FC<HeaderProps> = ({
  userRole,
  isAuthenticated,
  unreadCount,
  onUserRoleChange,
  onAttemptGovernmentAccess,
  onLogout,
  onToggleNotifications,
}) => {
  return (
    <header className="bg-white border-b border-gray-200 p-4 shadow-sm sticky top-0 z-40">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-4">
          <h1 className="text-xl font-bold text-gray-800">Scholarship Sahayata</h1>
          <span className="hidden sm:block text-sm text-gray-500">Aadhaar-DBT Awareness Portal</span>
        </div>
        
        <div className="flex items-center gap-2 sm:gap-4">
          <span className="hidden md:block text-sm text-gray-600">View as:</span>
          <button
            onClick={() => onUserRoleChange('student')}
            className={`px-3 py-2 text-sm sm:px-4 sm:py-2 rounded-lg font-semibold transition-colors ${
              userRole === 'student'
                ? 'bg-blue-600 text-white shadow-sm'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            Student
          </button>
          <button
            onClick={onAttemptGovernmentAccess}
            className={`px-3 py-2 text-sm sm:px-4 sm:py-2 rounded-lg font-semibold transition-colors ${
              userRole === 'government' && isAuthenticated
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            Government {isAuthenticated && '🔒'}
          </button>
          
          {isAuthenticated && userRole === 'government' && (
            <button
              onClick={onLogout}
              className="px-3 py-2 text-sm sm:px-4 sm:py-2 rounded-lg font-semibold bg-red-100 text-red-700 hover:bg-red-200 transition-colors"
            >
              Logout
            </button>
          )}
          
          {userRole === 'student' && (
            <div className="relative ml-2">
              <button
                onClick={onToggleNotifications}
                className="relative p-3 rounded-full hover:bg-gray-100 transition-colors"
                aria-label="Notifications"
              >
                <Bell className="w-6 h-6 text-gray-700" />
                {unreadCount > 0 && (
                  <span className="absolute top-1 right-1 bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center animate-pulse-fast">
                    {unreadCount > 9 ? '9+' : unreadCount}
                  </span>
                )}
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
