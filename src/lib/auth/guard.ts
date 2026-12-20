import 'server-only';
import { ApiError } from '@/lib/api/errors';
import { sessionManager } from '@/lib/db/session';
import { allowsOrigin, isStaffUser } from './policy';

export async function verifiedStaff(readonly = false) {
  let user;
  try {
    const manager = await sessionManager(readonly);
    user = manager.getUser(readonly);
  } catch (error) {
    if (error instanceof ApiError) throw error;
    throw new ApiError(503, 'AUTH_UNAVAILABLE', 'Sign-in verification is temporarily unavailable.');
  }
  if (!user) throw new ApiError(401, 'AUTH_REQUIRED', 'Sign in to continue.');
  if (!isStaffUser(user, process.env.LIBRARIAN_USER_IDS)) {
    throw new ApiError(403, 'STAFF_REQUIRED', 'This account is not authorized to access LibraryHub.');
  }
  return user;
}

export function requireOrigin(request: Request) {
  if (
    request.headers.get('sec-fetch-site') === 'cross-site' ||
    !allowsOrigin(request.headers.get('origin'), process.env.APP_ALLOWED_ORIGINS)
  ) {
    throw new ApiError(403, 'ORIGIN_FORBIDDEN', 'This request origin is not allowed.');
  }
}
