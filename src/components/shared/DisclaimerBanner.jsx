import { AlertTriangle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { useLanguage } from '@/lib/LanguageContext';

export default function DisclaimerBanner({ compact = false }) {
  const { t } = useLanguage();

  if (compact) {
    return (
      <div className="bg-amber-50 border border-amber-200 rounded-xl px-4 py-3 flex items-start gap-3">
        <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
        <p className="text-sm text-amber-800">
          {t('disclaimer_compact')}{' '}
          <Link to={createPageUrl('Safety')} className="underline font-medium hover:text-amber-900">
            {t('disclaimer_readMore')}
          </Link>
        </p>
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200 rounded-2xl p-6">
      <div className="flex items-start gap-4">
        <div className="p-3 bg-amber-100 rounded-xl">
          <AlertTriangle className="w-6 h-6 text-amber-600" />
        </div>
        <div className="flex-1">
          <h3 className="font-semibold text-amber-900 mb-2">{t('disclaimer_title')}</h3>
          <p className="text-amber-800 text-sm leading-relaxed">
            {t('disclaimer_body')}
          </p>
          <Link
            to={createPageUrl('Safety')}
            className="inline-block mt-3 text-sm font-medium text-amber-700 hover:text-amber-900 underline"
          >
            {t('disclaimer_readMore')} →
          </Link>
        </div>
      </div>
    </div>
  );
}