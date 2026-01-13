/**
 * Mock role system for CARBANS dashboard
 * Change this value to test different user roles
 */

export type UserRole = "admin" | "viewer"

// Change this to "viewer" to test viewer role
export const role: UserRole = "admin"

export function isAdmin(): boolean {
  return role === "admin"
}

export function isViewer(): boolean {
  return role === "viewer"
}
