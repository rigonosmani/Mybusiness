import { supabase } from '../lib/supabase.js';
import { asyncHandler, httpError } from './errors.js';

// Verifikon JWT-në e Supabase (Authorization: Bearer <token>)
// dhe kërkon që përdoruesi të ketë rresht në tabelën profiles.
export const requireStaff = asyncHandler(async (req, _res, next) => {
  const token = req.headers.authorization?.replace(/^Bearer\s+/i, '');
  if (!token) throw httpError(401, 'Duhet të kyçeni');

  const { data, error } = await supabase.auth.getUser(token);
  if (error || !data?.user) throw httpError(401, 'Sesion i pavlefshëm');

  const { data: profile } = await supabase
    .from('profiles').select('id, role, full_name').eq('id', data.user.id).maybeSingle();
  if (!profile) throw httpError(403, 'Nuk keni qasje në panel');

  req.user = { ...data.user, profile };
  next();
});
