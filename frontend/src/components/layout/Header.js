import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import api from '../../services/api';
import { Search, Moon, Sun, MessageSquare } from 'lucide-react';

export const Header = ({ onOpenWhatsAppDrawer, isDarkMode, setIsDarkMode }) => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [showDropdown, setShowDropdown] = useState(false);

  useEffect(() => {
    const searchPatients = async () => {
      if (searchTerm.trim().length > 1) {
        try {
          const res = await api.get(`/patients?search=${encodeURIComponent(searchTerm)}`);
          setSearchResults(res.data);
          setShowDropdown(true);
        } catch (err) {
          console.error("Search error", err);
        }
      } else {
        setSearchResults([]);
        setShowDropdown(false);
      }
    };
    const timer = setTimeout(searchPatients, 250);
    return () => clearTimeout(timer);
  }, [searchTerm]);

  const handleSelectPatient = (patientId) => {
    setShowDropdown(false);
    setSearchTerm('');
    navigate(`/dashboard/patient/${patientId}`);
  };

  return (
    <header className="h-14 bg-white dark:bg-zinc-900 border-b border-zinc-200 dark:border-zinc-800 px-5 flex items-center justify-between sticky top-0 z-30">
      {/* Search */}
      <div className="relative w-72">
        <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" />
        <input
          type="text"
          placeholder="Search patients..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          onFocus={() => searchTerm.length > 1 && setShowDropdown(true)}
          className="w-full pl-9 pr-3 py-1.5 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-md text-xs text-zinc-900 dark:text-zinc-100 placeholder-zinc-400 focus:outline-none focus:ring-1 focus:ring-zinc-300 dark:focus:ring-zinc-600"
        />
        {showDropdown && searchResults.length > 0 && (
          <div className="absolute top-full left-0 right-0 mt-1.5 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 rounded-lg shadow-lg z-50 overflow-hidden divide-y divide-zinc-100 dark:divide-zinc-800">
            {searchResults.map((pat) => (
              <div
                key={pat.id}
                onClick={() => handleSelectPatient(pat.id)}
                className="px-3 py-2.5 hover:bg-zinc-50 dark:hover:bg-zinc-800 cursor-pointer transition-colors"
              >
                <p className="text-xs font-medium text-zinc-900 dark:text-zinc-100">{pat.name}</p>
                <p className="text-[11px] text-zinc-400 mt-0.5">{pat.uhid} · {pat.age}Y · {pat.gender}</p>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Right */}
      <div className="flex items-center gap-3">
        <button
          onClick={onOpenWhatsAppDrawer}
          className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-medium text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
        >
          <MessageSquare className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Notifications</span>
        </button>

        <button
          onClick={() => setIsDarkMode(!isDarkMode)}
          className="p-1.5 rounded-md text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
        >
          {isDarkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
        </button>

        <div className="pl-3 border-l border-zinc-200 dark:border-zinc-700">
          <p className="text-xs font-medium text-zinc-900 dark:text-zinc-100">{user?.name}</p>
        </div>
      </div>
    </header>
  );
};
