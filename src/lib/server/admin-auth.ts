import "server-only";

import { cookies } from "next/headers";
import { ADMIN_COOKIE, verifyAdminSession } from "@/lib/server/admin-session";

export {
  ADMIN_COOKIE,
  adminCookieOptions,
  checkAdminPassword,
  createAdminSession,
  isAdminConfigured,
  verifyAdminSession,
} from "@/lib/server/admin-session";

export async function isAdminRequest() {
  const store = await cookies();
  return verifyAdminSession(store.get(ADMIN_COOKIE)?.value);
}
