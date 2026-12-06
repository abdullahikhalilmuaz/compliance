export const ROLE_HOME = {
  business: '/dashboard',
  admin: '/admin'
};

export const roleHome = (role) => ROLE_HOME[role] || '/';
