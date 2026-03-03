export const Permissions = {
  posts: {
    create: 'posts:create',
    list: 'posts:list',
    update: 'posts:update',
    delete: 'posts:delete',
    updateStatus: 'posts:update-status',
    viewHistory: 'posts:history:list',
  },
  users: {
    create: 'users:create',
    list: 'users:list',
    update: 'users:update',
    delete: 'users:delete',
  },
  campaigns: {
    create: 'campaigns:create',
    list: 'campaigns:list',
    update: 'campaigns:update',
    delete: 'campaigns:delete',
  },
  stages: {
    create: 'stages:create',
    list: 'stages:list',
    update: 'stages:update',
    delete: 'stages:delete',
  },
  participants: {
    create: 'participants:create',
    list: 'participants:list',
    update: 'participants:update',
    delete: 'participants:delete',
  },
  categories: {
    create: 'categories:create',
    list: 'categories:list',
    update: 'categories:update',
    delete: 'categories:delete',
  },
  avaliations: {
    create: 'avaliations:create',
    list: 'avaliations:list',
    update: 'avaliations:update',
    delete: 'avaliations:delete',
  },
  permissions: {
    create: 'permissions:create',
    list: 'permissions:list',
    update: 'permissions:update',
    delete: 'permissions:delete',
  },
  roles: {
    create: 'roles:create',
    list: 'roles:list',
    update: 'roles:update',
    delete: 'roles:delete',
  },
  userRoles: {
    create: 'user-roles:create',
    list: 'user-roles:list',
    update: 'user-roles:update',
    delete: 'user-roles:delete',
  },
  metrics: {
    view: 'metrics:view',
  },
  ranking: {
    view: 'ranking:view',
    defineSelection: 'ranking:define-selection',
  },
  reports: {
    export: 'reports:export',
  },
};
