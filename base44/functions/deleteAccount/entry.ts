import { createClientFromRequest } from 'npm:@base44/sdk@0.8.23';

Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);

    const user = await base44.auth.me();
    if (!user) {
      return Response.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // Delete all reviews created by this user — scoped by verified user ID, not email string
    await base44.entities.Review.deleteMany({ created_by_id: user.id });

    // Delete all feedback submitted by this user
    await base44.entities.Feedback.deleteMany({ created_by_id: user.id });

    // Delete the user record itself using service role
    await base44.asServiceRole.entities.User.delete(user.id);

    return Response.json({ success: true });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
});