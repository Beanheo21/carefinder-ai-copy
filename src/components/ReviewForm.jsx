import { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Star, ThumbsUp, ThumbsDown, Loader2 } from 'lucide-react';
import { Input } from '@/components/ui/input';

export default function ReviewForm({ hospitalId, onSuccess }) {
  const [rating, setRating] = useState(0);
  const [hoveredRating, setHoveredRating] = useState(0);
  const [reviewText, setReviewText] = useState('');
  const [wouldRecommend, setWouldRecommend] = useState(null);
  const [visitDate, setVisitDate] = useState('');

  const queryClient = useQueryClient();

  const createReview = useMutation({
    mutationFn: (reviewData) => base44.entities.Review.create(reviewData),
    onMutate: async (newReview) => {
      await queryClient.cancelQueries({ queryKey: ['reviews', hospitalId] });
      const previousReviews = queryClient.getQueryData(['reviews', hospitalId]);
      const optimisticReview = {
        id: `temp-${Date.now()}`,
        ...newReview,
        created_date: new Date().toISOString(),
      };
      queryClient.setQueryData(['reviews', hospitalId], (old = []) => [optimisticReview, ...old]);
      return { previousReviews };
    },
    onError: (_err, _newReview, context) => {
      queryClient.setQueryData(['reviews', hospitalId], context.previousReviews);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['reviews', hospitalId] });
      setRating(0);
      setReviewText('');
      setWouldRecommend(null);
      setVisitDate('');
      if (onSuccess) onSuccess();
    },
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (rating === 0 || wouldRecommend === null) {
      alert('Please provide a rating and recommendation');
      return;
    }

    createReview.mutate({
      hospital_id: hospitalId,
      rating,
      review_text: reviewText,
      would_recommend: wouldRecommend,
      visit_date: visitDate || undefined
    });
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white dark:bg-gray-900 rounded-2xl border border-border dark:border-gray-700 p-6">
      <h3 className="text-lg font-semibold text-foreground dark:text-white mb-6">Leave a Review</h3>

      {/* Star Rating */}
      <div className="mb-6">
        <Label className="text-sm font-medium text-muted-foreground dark:text-muted-foreground/40 mb-2 block">Your Rating *</Label>
        <div className="flex gap-1">
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              key={star}
              type="button"
              onClick={() => setRating(star)}
              onMouseEnter={() => setHoveredRating(star)}
              onMouseLeave={() => setHoveredRating(0)}
              className="w-11 h-11 flex items-center justify-center transition-transform active:scale-110 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2"
              aria-label={`Rate ${star} star${star > 1 ? 's' : ''}`}
            >
              <Star
                className={`w-8 h-8 ${
                  star <= (hoveredRating || rating)
                    ? 'fill-amber-400 text-amber-400'
                    : 'text-muted-foreground/40 dark:text-muted-foreground'
                }`}
              />
            </button>
          ))}
          {rating > 0 && (
            <span className="ml-2 text-muted-foreground dark:text-muted-foreground/60 font-medium">{rating} out of 5</span>
          )}
        </div>
      </div>

      {/* Would Recommend */}
      <div className="mb-6">
        <Label className="text-sm font-medium text-muted-foreground dark:text-muted-foreground/40 mb-2 block">Would you recommend this facility? *</Label>
        <div className="flex gap-3">
          <button
            type="button"
            onClick={() => setWouldRecommend(true)}
            aria-pressed={wouldRecommend === true}
            aria-label="Yes, I would recommend this facility"
            className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 min-h-[44px] rounded-xl border-2 transition-all select-none ${
              wouldRecommend === true
                ? 'border-green-500 bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400'
                : 'border-border dark:border-gray-600 active:border-gray-400 dark:active:border-gray-400'
            }`}
          >
            <ThumbsUp className="w-5 h-5" />
            Yes
          </button>
          <button
            type="button"
            onClick={() => setWouldRecommend(false)}
            aria-pressed={wouldRecommend === false}
            aria-label="No, I would not recommend this facility"
            className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 min-h-[44px] rounded-xl border-2 transition-all select-none ${
              wouldRecommend === false
                ? 'border-red-500 bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-400'
                : 'border-border dark:border-gray-600 active:border-gray-400 dark:active:border-gray-400'
            }`}
          >
            <ThumbsDown className="w-5 h-5" />
            No
          </button>
        </div>
      </div>

      {/* Visit Date */}
      <div className="mb-6">
        <Label htmlFor="visitDate" className="text-sm font-medium text-muted-foreground dark:text-muted-foreground/40 mb-2 block">
          Visit Date (optional)
        </Label>
        <Input
          id="visitDate"
          type="date"
          value={visitDate}
          onChange={(e) => setVisitDate(e.target.value)}
          max={new Date().toISOString().split('T')[0]}
          className="w-full"
        />
      </div>

      {/* Review Text */}
      <div className="mb-6">
        <Label htmlFor="reviewText" className="text-sm font-medium text-muted-foreground dark:text-muted-foreground/40 mb-2 block">
          Your Review (optional)
        </Label>
        <Textarea
          id="reviewText"
          placeholder="Share your experience with this facility..."
          value={reviewText}
          onChange={(e) => setReviewText(e.target.value)}
          rows={4}
          className="resize-none"
        />
      </div>

      <Button
        type="submit"
        disabled={createReview.isPending || rating === 0 || wouldRecommend === null}
        className="w-full h-12 bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 border-0 gap-2"
      >
        {createReview.isPending ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            Submitting...
          </>
        ) : (
          'Submit Review'
        )}
      </Button>
    </form>
  );
}