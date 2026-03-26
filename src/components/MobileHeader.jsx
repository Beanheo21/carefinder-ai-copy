import { ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { hasInAppHistory } from '@/lib/navHistory';

export default function MobileHeader({ title, showBack = true, rightButton }) {
  const navigate = useNavigate();

  const handleBack = () => {
    // Use in-app depth counter — reliable in WebView where
    // window.history.state.idx can be reset to 0 by the container.
    // NavigationTracker handles decrementing depth on the resulting POP event.
    if (hasInAppHistory()) {
      navigate(-1);
    } else {
      navigate('/', { replace: true });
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
              className="w-11 h-11 dark:text-gray-200 dark:hover:bg-gray-800"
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