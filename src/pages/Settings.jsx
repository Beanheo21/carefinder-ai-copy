import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { base44 } from '@/api/base44Client';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { Trash2, LogOut, AlertTriangle, ChevronRight, Info, Shield, Loader2, Bookmark, ShieldCheck, HeartPulse } from 'lucide-react';

export default function Settings() {
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [deleteStep, setDeleteStep] = useState(1); // 1: confirm, 2: final confirm
  const [confirmText, setConfirmText] = useState('');

  const handleDeleteAccount = async () => {
    if (confirmText.toLowerCase() !== 'delete') return;
    setDeleting(true);
    try {
      await base44.functions.invoke('deleteAccount', {});
      base44.auth.logout();
    } catch (e) {
      setDeleting(false);
      alert('Something went wrong. Please try again.');
    }
  };

  const handleLogout = () => {
    base44.auth.logout();
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white dark:from-gray-950 dark:to-gray-900">
      <div className="max-w-2xl mx-auto px-6 py-12">
        {/* Header */}
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">Settings</h1>

        {/* Quick Access */}
        <section className="mb-6">
          <h2 className="text-xs font-semibold uppercase tracking-widest text-gray-500 dark:text-gray-400 mb-3 px-1">My Health Tools</h2>
          <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 overflow-hidden">
            <Link
              to={createPageUrl('EmergencyProfile')}
              className="w-full flex items-center justify-between px-5 py-4 min-h-[56px] hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="p-2 bg-red-100 dark:bg-red-900/30 rounded-xl">
                  <HeartPulse className="w-5 h-5 text-red-600 dark:text-red-400" />
                </div>
                <span className="font-medium text-gray-900 dark:text-white">Emergency Profile</span>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </Link>

            <div className="border-t border-gray-100 dark:border-gray-700" />

            <Link
              to={createPageUrl('SavedHospitals')}
              className="w-full flex items-center justify-between px-5 py-4 min-h-[56px] hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-xl">
                  <Bookmark className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                </div>
                <span className="font-medium text-gray-900 dark:text-white">Saved Facilities</span>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </Link>

            <div className="border-t border-gray-100 dark:border-gray-700" />

            <Link
              to={createPageUrl('InsuranceVault')}
              className="w-full flex items-center justify-between px-5 py-4 min-h-[56px] hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="p-2 bg-green-100 dark:bg-green-900/30 rounded-xl">
                  <ShieldCheck className="w-5 h-5 text-green-600 dark:text-green-400" />
                </div>
                <span className="font-medium text-gray-900 dark:text-white">Insurance Vault</span>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </Link>
          </div>
        </section>

        {/* Account Section */}
        <section className="mb-6">
          <h2 className="text-xs font-semibold uppercase tracking-widest text-gray-500 dark:text-gray-400 mb-3 px-1">Account</h2>
          <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 overflow-hidden">
            <button
              onClick={handleLogout}
              aria-label="Sign out of your account"
              className="w-full flex items-center justify-between px-5 py-4 min-h-[56px] hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors select-none"
            >
              <div className="flex items-center gap-3">
                <div className="p-2 bg-gray-100 dark:bg-gray-700 rounded-xl">
                  <LogOut className="w-5 h-5 text-gray-600 dark:text-gray-300" />
                </div>
                <span className="font-medium text-gray-900 dark:text-white">Sign Out</span>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </button>

            <div className="border-t border-gray-100 dark:border-gray-700" />

            <button
              onClick={() => setShowDeleteConfirm(true)}
              aria-label="Delete your account permanently"
              className="w-full flex items-center justify-between px-5 py-4 min-h-[56px] hover:bg-red-50 dark:hover:bg-red-900/10 transition-colors select-none"
            >
              <div className="flex items-center gap-3">
                <div className="p-2 bg-red-100 dark:bg-red-900/30 rounded-xl">
                  <Trash2 className="w-5 h-5 text-red-600 dark:text-red-400" />
                </div>
                <span className="font-medium text-red-600 dark:text-red-400">Delete Account</span>
              </div>
              <ChevronRight className="w-5 h-5 text-red-400" />
            </button>
          </div>
        </section>

        {/* About Section */}
        <section className="mb-6">
          <h2 className="text-xs font-semibold uppercase tracking-widest text-gray-500 dark:text-gray-400 mb-3 px-1">About</h2>
          <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 overflow-hidden">
            <Link
              to={createPageUrl('Privacy')}
              aria-label="View Privacy Policy"
              className="w-full flex items-center justify-between px-5 py-4 min-h-[56px] hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors select-none"
            >
              <div className="flex items-center gap-3">
                <div className="p-2 bg-purple-100 dark:bg-purple-900/30 rounded-xl">
                  <Shield className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                </div>
                <span className="font-medium text-gray-900 dark:text-white">Privacy Policy</span>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </Link>

            <div className="border-t border-gray-100 dark:border-gray-700" />

            <div className="flex items-center justify-between px-5 py-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-xl">
                  <Info className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                </div>
                <span className="font-medium text-gray-900 dark:text-white">App Version</span>
              </div>
              <span className="text-sm text-gray-500 dark:text-gray-400">1.0.0</span>
            </div>
          </div>
        </section>

        <p className="text-center text-xs text-gray-500 dark:text-gray-500 mt-8">
          CareGuide — Student-Built Healthcare Guide
        </p>
      </div>

      {/* Delete Account Modal */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-end sm:items-center justify-center p-4">
          <div className="bg-white dark:bg-gray-800 rounded-3xl w-full max-w-md p-6 shadow-2xl">
            <div className="flex items-center justify-center w-16 h-16 bg-red-100 dark:bg-red-900/30 rounded-2xl mx-auto mb-5">
              <AlertTriangle className="w-8 h-8 text-red-600 dark:text-red-400" />
            </div>
            <h2 className="text-xl font-bold text-gray-900 dark:text-white text-center mb-2">Delete Account</h2>
            <p className="text-sm text-gray-600 dark:text-gray-400 text-center mb-6">
              This will permanently delete your account and all your reviews. This action <strong>cannot be undone</strong>.
            </p>

            <div className="mb-5">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Type <strong>delete</strong> to confirm:
              </label>
              <Input
                type="text"
                value={confirmText}
                onChange={(e) => setConfirmText(e.target.value)}
                placeholder="delete"
                className="h-12"
              />
            </div>

            <div className="flex gap-3">
              <Button
                variant="outline"
                onClick={() => { setShowDeleteConfirm(false); setConfirmText(''); }}
                aria-label="Cancel account deletion"
                className="flex-1 min-h-[44px] select-none"
                disabled={deleting}
              >
                Cancel
              </Button>
              <Button
                onClick={handleDeleteAccount}
                disabled={confirmText.toLowerCase() !== 'delete' || deleting}
                aria-label="Confirm permanent account deletion"
                className="flex-1 min-h-[44px] bg-red-600 hover:bg-red-700 text-white select-none"
              >
                {deleting ? <><Loader2 className="w-4 h-4 animate-spin" /> Deleting...</> : 'Delete Account'}
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}