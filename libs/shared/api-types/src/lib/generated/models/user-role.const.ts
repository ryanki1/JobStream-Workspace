export const USER_ROLES = {
  Admin: 0,
  Company: 1,
  Freelancer: 2
} as const;

// Damit kannst du trotzdem den generierten Typ zur Absicherung nutzen
import { UserRole as GeneratedUserRole } from './UserRole'; 
export const UserRoleValue: Record<keyof typeof USER_ROLES, GeneratedUserRole> = USER_ROLES;