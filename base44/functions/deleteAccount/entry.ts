import { createClientFromRequest } from 'npm:@base44/sdk@0.8.23';

Deno.serve(async (req) => {
  const base44 = createClientFromRequest(req);

  const user = await base44.auth.me();
  if (!user) {
    return Response.json({ error: 'Unauthorized' }, { status: 401 });
  }

  // Delete all reviews created by this user
  const reviews = await base44.entities.Review.filter({ created_by: user.email });
  for (const review of reviews) {
    await base44.entities.Review.delete(review.id);
  }

  // Delete all feedback submitted by this user
  const feedbacks = await base44.entities.Feedback.filter({ created_by: user.email });
  for (const fb of feedbacks) {
    await base44.entities.Feedback.delete(fb.id);
  }

  // Delete the user record itself using service role
  await base44.asServiceRole.entities.User.delete(user.id);

  return Response.json({ success: true });
});