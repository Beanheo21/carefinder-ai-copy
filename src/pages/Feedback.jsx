import { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import { 
  MessageSquare, ThumbsUp, Meh, ThumbsDown, 
  Send, CheckCircle, Loader2 
} from 'lucide-react';
import MobileHeader from '@/components/MobileHeader';

const HELPFUL_OPTIONS = [
  { id: 'yes', label: 'Yes, very helpful!', icon: ThumbsUp, color: 'green' },
  { id: 'somewhat', label: 'Somewhat helpful', icon: Meh, color: 'yellow' },
  { id: 'no', label: 'Not really', icon: ThumbsDown, color: 'red' },
];

export default function Feedback() {
  const [helpful, setHelpful] = useState(null);
  const [improvement, setImprovement] = useState('');
  const [email, setEmail] = useState('');
  const [anonymous, setAnonymous] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const queryClient = useQueryClient();

  const submitMutation = useMutation({
    mutationFn: (data) => base44.entities.Feedback.create(data),
    onMutate: () => {
      // Optimistically show success immediately
      setSubmitError('');
      setSubmitted(true);
    },
    onError: () => {
      // Roll back on error and show message
      setSubmitted(false);
      setSubmitError('Something went wrong. Please try again.');
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['feedback'] });
    },
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitError('');
    submitMutation.mutate({
      helpful,
      improvement,
      email: anonymous ? '' : email,
      anonymous,
    });
  };

  if (submitted) {
    return (
      <>
        <MobileHeader title="Feedback" />
        <div className="min-h-screen bg-background flex items-center justify-center px-6">
          <div className="text-center max-w-md">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-green-100 rounded-full mb-6">
              <CheckCircle className="w-10 h-10 text-green-600" />
            </div>
            <h1 className="text-3xl font-bold text-foreground mb-4">Thank You!</h1>
            <p className="text-muted-foreground text-lg">
              Your feedback helps us improve this app for our community. 
              We truly appreciate you taking the time to share your thoughts.
            </p>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <MobileHeader title="Feedback" />
      <div className="min-h-screen bg-background">
      <div className="max-w-2xl mx-auto px-6 py-16">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-2xl mb-6">
            <MessageSquare className="w-8 h-8 text-primary" />
          </div>
          <h1 className="text-4xl font-bold text-foreground mb-4">Share Your Feedback</h1>
          <p className="text-xl text-muted-foreground">
            Help us improve this app for everyone in our community
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Helpful Question */}
          <div className="bg-white rounded-2xl border border-border p-8">
            <h2 className="text-xl font-semibold text-foreground mb-6">
              Was this app helpful to you?
            </h2>
            
            <div className="grid sm:grid-cols-3 gap-4" role="group" aria-label="Was this app helpful?">
              {HELPFUL_OPTIONS.map(option => {
                const Icon = option.icon;
                const isSelected = helpful === option.id;
                const colorStyles = {
                  green: 'border-green-300 bg-green-50 ring-green-200',
                  yellow: 'border-yellow-300 bg-yellow-50 ring-yellow-200',
                  red: 'border-red-300 bg-red-50 ring-red-200',
                };
                const iconColors = {
                  green: 'text-green-500',
                  yellow: 'text-yellow-500',
                  red: 'text-red-500',
                };

                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => setHelpful(option.id)}
                    aria-pressed={isSelected}
                    aria-label={option.label}
                    className={`p-5 rounded-xl border-2 text-center transition-all ${
                      isSelected 
                        ? `${colorStyles[option.color]} ring-4` 
                        : 'border-border active:border-gray-400'
                    }`}
                  >
                    <Icon className={`w-8 h-8 mx-auto mb-3 ${isSelected ? iconColors[option.color] : 'text-muted-foreground/60'}`} />
                    <span className={`font-medium ${isSelected ? 'text-foreground' : 'text-muted-foreground'}`}>
                      {option.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Improvement Suggestions */}
          <div className="bg-white rounded-2xl border border-border p-8">
            <h2 className="text-xl font-semibold text-foreground mb-2">
              How can we improve?
            </h2>
            <p className="text-muted-foreground mb-4">
              Any suggestions, issues, or features you'd like to see?
            </p>
            <Textarea
              id="improvement"
              value={improvement}
              onChange={(e) => setImprovement(e.target.value)}
              placeholder="Share your thoughts..."
              aria-label="Suggestions for improvement"
              className="min-h-32 text-lg"
            />
          </div>

          {/* Contact (Optional) */}
          <div className="bg-white rounded-2xl border border-border p-8">
            <h2 className="text-xl font-semibold text-foreground mb-2">
              Your Email (Optional)
            </h2>
            <p className="text-muted-foreground mb-4">
              Leave your email if you'd like us to follow up
            </p>
            <Input
              id="feedbackEmail"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your.email@example.com"
              aria-label="Your email address (optional)"
              className="h-12 text-lg mb-4"
              disabled={anonymous}
            />
            <div className="flex items-center space-x-2">
              <Checkbox 
                id="anonymous" 
                checked={anonymous}
                onCheckedChange={setAnonymous}
              />
              <label
                htmlFor="anonymous"
                className="text-sm text-muted-foreground cursor-pointer"
              >
                Submit anonymously
              </label>
            </div>
          </div>

          {submitError && (
            <div role="alert" className="bg-red-50 border border-red-200 rounded-xl p-4 text-red-700 text-sm">
              {submitError}
            </div>
          )}

          {/* Submit */}
          <Button
            type="submit"
            disabled={!helpful || submitMutation.isPending}
            aria-label="Submit your feedback"
            aria-busy={submitMutation.isPending}
            className="w-full h-14 text-lg bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 border-0 gap-2"
          >
            {submitMutation.isPending ? (
              <><Loader2 className="w-5 h-5 animate-spin" /> Submitting...</>
            ) : (
              <>
                <Send className="w-5 h-5" />
                Submit Feedback
              </>
            )}
          </Button>
        </form>
      </div>
      </div>
    </>
  );
}