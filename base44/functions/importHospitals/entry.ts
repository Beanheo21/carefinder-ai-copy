import { createClientFromRequest } from 'npm:@base44/sdk@0.8.23';

Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);

    const user = await base44.auth.me();
    if (!user) {
      return Response.json({ error: 'Unauthorized' }, { status: 401 });
    }

    if (user.role !== 'admin') {
      return Response.json({ error: 'Forbidden: admin access required' }, { status: 403 });
    }

    const body = await req.json();
    const hospitals = body?.hospitals;

    if (!Array.isArray(hospitals) || hospitals.length === 0) {
      return Response.json({ error: 'No hospitals provided' }, { status: 400 });
    }

    const created = await base44.asServiceRole.entities.Hospital.bulkCreate(hospitals);

    return Response.json({ success: true, imported: created.length });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
});