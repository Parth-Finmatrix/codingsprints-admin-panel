export const ROLE_PERMISSIONS = {
  admin: {
    routes: ["/admin"],
    home: "/admin/dashboard",
  },
  user: {
    routes: ["/portal"],
    home: "/portal/dashboard",
  },
} as const;

export type Role = keyof typeof ROLE_PERMISSIONS;
