export const authRoles = ["attendee", "organizer", "admin"] as const;

export type AuthRole = (typeof authRoles)[number];

export const defaultAuthRole: AuthRole = "attendee";

export const elevatedRoles: AuthRole[] = ["organizer", "admin"];
