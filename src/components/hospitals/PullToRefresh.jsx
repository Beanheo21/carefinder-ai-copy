import { useState, useRef, useCallback, useEffect } from 'react';
import { Loader2 } from 'lucide-react';

const THRESHOLD = 72; // px to trigger refresh
const MAX_PULL = 120; // px max visual stretch

export default function PullToRefresh({ onRefresh, children }) {
  const [pullY, setPullY] = useState(0);
  const [refreshing, setRefreshing] = useState(false);
  const startY = useRef(null);
  const containerRef = useRef(null);

  const getScrollTop = () => {
    const main = document.querySelector('main');
    return main ? main.scrollTop : 0;
  };

  const onTouchStart = useCallback((e) => {
    if (getScrollTop() === 0) {
      startY.current = e.touches[0].clientY;
    }
  }, []);

  const onTouchMove = useCallback((e) => {
    if (startY.current === null || refreshing) return;
    const delta = e.touches[0].clientY - startY.current;
    if (delta > 0) {
      setPullY(Math.min(delta, MAX_PULL));
    }
  }, [refreshing]);

  const onTouchEnd = useCallback(async () => {
    if (pullY >= THRESHOLD && !refreshing) {
      setRefreshing(true);
      setPullY(THRESHOLD);
      await onRefresh();
      setRefreshing(false);
    }
    setPullY(0);
    startY.current = null;
  }, [pullY, refreshing, onRefresh]);

  const progress = Math.min(pullY / THRESHOLD, 1);
  const indicatorVisible = pullY > 8 || refreshing;

  return (
    <div
      ref={containerRef}
      onTouchStart={onTouchStart}
      onTouchMove={onTouchMove}
      onTouchEnd={onTouchEnd}
      className="relative"
    >
      {/* Pull indicator */}
      <div
        className="absolute left-0 right-0 flex justify-center z-50 pointer-events-none overflow-hidden transition-all duration-200"
        style={{
          top: refreshing ? 12 : Math.max(pullY - 48, -48),
          opacity: indicatorVisible ? Math.max(progress, refreshing ? 1 : 0) : 0,
        }}
      >
        <div className="bg-white dark:bg-gray-800 rounded-full p-2 shadow-lg border border-gray-100 dark:border-gray-700">
          <Loader2
            className={`w-5 h-5 text-blue-600 dark:text-blue-400 ${refreshing ? 'animate-spin' : ''}`}
            style={{ transform: refreshing ? undefined : `rotate(${progress * 360}deg)` }}
          />
        </div>
      </div>

      {/* Content shift down while pulling */}
      <div
        style={{
          transform: `translateY(${refreshing ? 0 : pullY * 0.4}px)`,
          transition: pullY === 0 ? 'transform 0.3s ease' : undefined,
        }}
      >
        {children}
      </div>
    </div>
  );
}