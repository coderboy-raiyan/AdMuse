// STAND-IN, NOT AUTHENTICATION (plan 02). Everyone is the same sample user.
// Real sign-in replaces the body; callers already pass the id to every query.
export async function requireUserId(): Promise<string> {
  return "user_sample";
}
