import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { Star, ThumbsUp, ThumbsDown, User, ChevronDown } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { format } from 'date-fns';

const PAGE_SIZE = 5;

export default function ReviewsList({ hospitalId }) {
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const { data: reviews = [], isLoading } = useQuery({
    queryKey: ['reviews', hospitalId],
    queryFn: () => base44.entities.Review.filter({ hospital_id: hospitalId }, '-created_date'),
  });

  if (isLoading) {
    return (
      <div className="space-y-4 animate-pulse">
        {[1, 2].map(i => (
          <div key={i} className="bg-white dark:bg-gray-900 rounded-xl border border-border dark:border-gray-700 p-6">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-muted dark:bg-gray-700 rounded-full" />
              <div className="space-y-1.5">
                <div className="h-4 w-24 bg-muted dark:bg-gray-700 rounded-md" />
                <div className="h-3 w-32 bg-muted dark:bg-gray-700 rounded-md" />
              </div>
            </div>
            <div className="h-4 w-full bg-muted dark:bg-gray-700 rounded-md mb-2" />
            <div className="h-4 w-3/4 bg-muted dark:bg-gray-700 rounded-md" />
          </div>
        ))}
      </div>
    );
  }

  if (reviews.length === 0) {
    return (
      <div className="text-center py-12 bg-muted dark:bg-gray-800 rounded-2xl">
        <p className="text-muted-foreground dark:text-muted-foreground/60">No reviews yet. Be the first to review this facility!</p>
      </div>
    );
  }

  const visibleReviews = reviews.slice(0, visibleCount);
  const hasMore = visibleCount < reviews.length;

  return (
    <div className="space-y-4">
      {visibleReviews.map((review) => (
        <div key={review.id} className="bg-white dark:bg-gray-900 rounded-xl border border-border dark:border-gray-700 p-6">
          <div className="flex items-start justify-between mb-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary/10 dark:bg-blue-900 rounded-full flex items-center justify-center">
                <User className="w-5 h-5 text-primary dark:text-blue-400" />
              </div>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <div className="flex">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        className={`w-4 h-4 ${
                          star <= review.rating
                            ? 'fill-amber-400 text-amber-400'
                            : 'text-muted-foreground/40'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-sm font-semibold text-foreground dark:text-white">{review.rating}.0</span>
                </div>
                <p className="text-xs text-muted-foreground dark:text-muted-foreground/60">
                  {format(new Date(review.created_date), 'MMMM d, yyyy')}
                  {review.visit_date && ` • Visited ${format(new Date(review.visit_date), 'MMM yyyy')}`}
                </p>
              </div>
            </div>
            <Badge
              className={`${
                review.would_recommend
                  ? 'bg-green-100 text-green-700'
                  : 'bg-red-100 text-red-700'
              } gap-1`}
            >
              {review.would_recommend ? (
                <>
                  <ThumbsUp className="w-3 h-3" /> Recommends
                </>
              ) : (
                <>
                  <ThumbsDown className="w-3 h-3" /> Does Not Recommend
                </>
              )}
            </Badge>
          </div>
          
          {review.review_text && (
            <p className="text-muted-foreground dark:text-muted-foreground/40 text-sm leading-relaxed">{review.review_text}</p>
          )}
        </div>
      ))}
      {hasMore && (
        <Button
          variant="outline"
          onClick={() => setVisibleCount(c => c + PAGE_SIZE)}
          aria-label={`Load more reviews (${reviews.length - visibleCount} remaining)`}
          className="w-full gap-2 min-h-[44px]"
        >
          <ChevronDown className="w-4 h-4" />
          Load More Reviews ({reviews.length - visibleCount} remaining)
        </Button>
      )}
    </div>
  );
}