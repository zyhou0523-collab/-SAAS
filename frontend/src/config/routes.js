import { menus } from './menu.js';

export const routes = [
  {
    path: '/dashboard',
    title: '平台首页',
    section: 'Platform Workspace',
    module: 'platform-bootstrap',
    moduleCode: 'PLATFORM',
    permissions: ['platform:view'],
    requiredRoles: ['SUPER_ADMIN', 'TENANT_ADMIN', 'BUYER', 'WAREHOUSE', 'SUPPLIER']
  },
  ...menus.flatMap((menu) =>
    menu.children.map((child) => ({
      ...child,
      section: menu.title,
      badge: menu.badge,
      moduleCode: menu.moduleCode,
      requiredRoles: child.requiredRoles || menu.requiredRoles
    }))
  )
];

export function findRoute(path) {
  return routes.find((route) => route.path === path) || routes[0];
}
