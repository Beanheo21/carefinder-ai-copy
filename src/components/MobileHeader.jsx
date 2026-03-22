import { ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';

export default function MobileHeader({ title, showBack = true, rightButton }) {
  const navigate = useNavigate();

  const handleBack = () => {
    // If there's no history to go back to, fall back to home
    if (window.history.state?.idx === 0 || window.history.length <= 1) {
      navigate('/', { replace: true });
    } else {
      navigate(-1);
    }
  };

  return (
    <header 
      className="sticky top-0 z-40 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 select-none"
      style={{ paddingTop: 'env(safe-area-inset-top)' }}
    >
      <div className="flex items-center justify-between h-14 px-4">
        <div className="w-12">
          {showBack && (
            <Button
              variant="ghost"
              size="icon"
              onClick={handleBack}
              aria-label="Go back"
              className="dark:text-gray-200 dark:hover:bg-gray-800"
            >
              <ArrowLeft className="w-5 h-5" />
            </Button>
          )}
        </div>
        
        <h1 className="text-lg font-semibold text-gray-900 dark:text-white truncate flex-1 text-center px-2">
          {title}
        </h1>
        
        <div className="w-12 flex justify-end">
          {rightButton}
        </div>
      </div>
    </header>
  );
}