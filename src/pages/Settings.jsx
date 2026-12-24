import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { base44 } from '@/api/base44Client';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { Trash2, LogOut, AlertTriangle, ChevronRight, Info, Shield, Loader2, Bookmark, ShieldCheck, HeartPulse, Sun, Moon, Monitor, Type, Contrast, Languages } from 'lucide-react';
import { useAccessibilitySettings } from '@/hooks/useAccessibilitySettings';
import { useLanguage } from '@/lib/LanguageContext';

function SegmentedControl({ options, value, onChange, ariaLabel }) {
  return (
    <div className="flex items-center bg-muted rounded-xl p-1" role="group" aria-label={ariaLabel}>
      {options.map(opt => (
        <button
          key={opt.value}
          onClick={() => onChange(opt.value)}
          aria-pressed={value === opt.value}
          className={`flex-1 flex items-center justify-center gap-1.5 px-2 py-2 min-h-[40px] rounded-lg text-xs font-medium transition-colors ${
            value === opt.value ? 'bg-white dark:bg-gray-700 text-foreground shadow-sm' : 'text-muted-foreground'
          }`}
        >
          {opt.icon}
          {opt.label}
        </button>
      ))}
    </div>
  );
}

export default function Settings() {
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [deleteStep, setDeleteStep] = useState(1); // 1: confirm, 2: final confirm
  const [confirmText, setConfirmText] = useState('');
  const { settings: a11y, update: updateA11y } = useAccessibilitySettings();
  const { language, setLanguage, t } = useLanguage();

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
    <div className="min-h-screen bg-background">
      <div className="max-w-2xl mx-auto px-6 py-12">
        {/* Header */}
        <h1 className="text-3xl font-bold text-foreground mb-8">Settings</h1>

        {/* Quick Access */}
        <section className="mb-6">
          <h2 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-3 px-1">My Health Tools</h2>
          <div className="bg-card rounded-2xl border border-border overflow-hidden">
            <Link
              to={createPageUrl('EmergencyProfile')}
              className="w-full flex items-center justify-between px-5 py-4 min-h-[56px] hover:bg-accent transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="p-2 bg-red-100 dark:bg-red-900/30 rounded-xl">
                  <HeartPulse className="w-5 h-5 text-red-600 dark:text-red-400" />
                </div>
                <span className="font-medium text-foreground">Emergency Profile</span>
              </div>
              <ChevronRight className="w-5 h-5 text-muted-foreground" />
            </Link>

            <div className="border-t border-border" />

            <Link
              to={createPageUrl('SavedHospitals')}
              className="w-full flex items-center justify-between px-5 py-4 min-h-[56px] hover:bg-accent transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="p-2 bg-primary/10 dark:bg-blue-900/30 rounded-xl">
                  <Bookmark className="w-5 h-5 text-primary dark:text-blue-400" />
                </div>
                <span className="font-medium text-foreground">Saved Facilities</span>
              </div>
              <ChevronRight className="w-5 h-5 text-muted-foreground" />
            </Link>

            <div className="border-t border-border" />

            <Link
              to={createPageUrl('InsuranceVault')}
              className="w-full flex items-center justify-between px-5 py-4 min-h-[56px] hover:bg-accent transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="p-2 bg-green-100 dark:bg-green-900/30 rounded-xl">
                  <ShieldCheck className="w-5 h-5 text-green-600 dark:text-green-400" />
                </div>
                <span className="font-medium text-foreground">Insurance Vault</span>
              </div>
              <ChevronRight className="w-5 h-5 text-muted-foreground" />
            </Link>
          </div>
        </section>

        {/* Display & Accessibility */}
        <section className="mb-6">
          <h2 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-3 px-1">{t('settings_display')}</h2>
          <div className="bg-card rounded-2xl border border-border overflow-hidden p-5 space-y-5">
            <div>
              <label className="flex items-center gap-2 text-sm font-medium text-foreground mb-2">
                <Sun className="w-4 h-4" /> {t('settings_theme')}
              </label>
              <SegmentedControl
                ariaLabel={t('settings_theme')}
                value={a11y.theme}
                onChange={(v) => updateA11y({ theme: v })}
                options={[
                  { value: 'system', label: t('settings_theme_system'), icon: <Monitor className="w-3.5 h-3.5" /> },
                  { value: 'light', label: t('settings_theme_light'), icon: <Sun className="w-3.5 h-3.5" /> },
                  { value: 'dark', label: t('settings_theme_dark'), icon: <Moon className="w-3.5 h-3.5" /> },
                ]}
              />
            </div>

            <div>
              <label className="flex items-center gap-2 text-sm font-medium text-foreground mb-2">
                <Type className="w-4 h-4" /> {t('settings_textSize')}
              </label>
              <SegmentedControl
                ariaLabel={t('settings_textSize')}
                value={a11y.textSize}
                onChange={(v) => updateA11y({ textSize: v })}
                options={[
                  { value: 'normal', label: t('settings_textSize_normal') },
                  { value: 'large', label: t('settings_textSize_large') },
                  { value: 'xlarge', label: t('settings_textSize_xlarge') },
                ]}
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Contrast className="w-4 h-4 text-foreground" />
                <div>
                  <p className="text-sm font-medium text-foreground">{t('settings_highContrast')}</p>
                  <p className="text-xs text-muted-foreground">{t('settings_highContrastSub')}</p>
                </div>
              </div>
              <button
                role="switch"
                aria-checked={a11y.highContrast}
                aria-label={t('settings_highContrast')}
                onClick={() => updateA11y({ highContrast: !a11y.highContrast })}
                className={`w-11 h-6 rounded-full transition-colors relative flex-shrink-0 ${a11y.highContrast ? 'bg-primary' : 'bg-muted'}`}
              >
                <span className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform ${a11y.highContrast ? 'translate-x-5' : 'translate-x-0.5'}`} />
              </button>
            </div>

            <div>
              <label className="flex items-center gap-2 text-sm font-medium text-foreground mb-2">
                <Languages className="w-4 h-4" /> {t('settings_language')}
              </label>
              <SegmentedControl
                ariaLabel={t('settings_language')}
                value={language}
                onChange={setLanguage}
                options={[
                  { value: 'en', label: 'English' },
                  { value: 'es', label: 'Español' },
                ]}
              />
            </div>
          </div>
        </section>

        {/* Account Section */}
        <section className="mb-6">
          <h2 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-3 px-1">Account</h2>
          <div className="bg-card rounded-2xl border border-border overflow-hidden">
            <button
              onClick={handleLogout}
              aria-label="Sign out of your account"
              className="w-full flex items-center justify-between px-5 py-4 min-h-[56px] hover:bg-accent transition-colors select-none"
            >
              <div className="flex items-center gap-3">
                <div className="p-2 bg-muted rounded-xl">
                  <LogOut className="w-5 h-5 text-muted-foreground" />
                </div>
                <span className="font-medium text-foreground">Sign Out</span>
              </div>
              <ChevronRight className="w-5 h-5 text-muted-foreground" />
            </button>

            <div className="border-t border-border" />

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
          <h2 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-3 px-1">About</h2>
          <div className="bg-card rounded-2xl border border-border overflow-hidden">
            <Link
              to={createPageUrl('Privacy')}
              aria-label="View Privacy Policy"
              className="w-full flex items-center justify-between px-5 py-4 min-h-[56px] hover:bg-accent transition-colors select-none"
            >
              <div className="flex items-center gap-3">
                <div className="p-2 bg-purple-100 dark:bg-purple-900/30 rounded-xl">
                  <Shield className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                </div>
                <span className="font-medium text-foreground">Privacy Policy</span>
              </div>
              <ChevronRight className="w-5 h-5 text-muted-foreground" />
            </Link>

            <div className="border-t border-border" />

            <div className="flex items-center justify-between px-5 py-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-primary/10 dark:bg-blue-900/30 rounded-xl">
                  <Info className="w-5 h-5 text-primary dark:text-blue-400" />
                </div>
                <span className="font-medium text-foreground">App Version</span>
              </div>
              <span className="text-sm text-muted-foreground">1.0.0</span>
            </div>
          </div>
        </section>

        <p className="text-center text-xs text-muted-foreground mt-8">
          CareGuide — Student-Built Healthcare Guide
        </p>
      </div>

      {/* Delete Account Modal */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-end sm:items-center justify-center p-4">
          <div className="bg-card rounded-3xl w-full max-w-md p-6 shadow-2xl">
            <div className="flex items-center justify-center w-16 h-16 bg-red-100 dark:bg-red-900/30 rounded-2xl mx-auto mb-5">
              <AlertTriangle className="w-8 h-8 text-red-600 dark:text-red-400" />
            </div>
            <h2 className="text-xl font-bold text-foreground text-center mb-2">Delete Account</h2>
            <p className="text-sm text-muted-foreground text-center mb-6">
              This will permanently delete your account and all your reviews. This action <strong>cannot be undone</strong>.
            </p>

            <div className="mb-5">
              <label className="block text-sm font-medium text-muted-foreground mb-2">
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