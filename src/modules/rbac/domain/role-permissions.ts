import { Permissions } from './permissions';

export const RolePermissions = {
  ADMIN: [
    // Posts
    Permissions.posts.create,
    Permissions.posts.list,
    Permissions.posts.update,
    Permissions.posts.delete,
    Permissions.posts.updateStatus,
    Permissions.posts.viewHistory,
    // Users
    Permissions.users.create,
    Permissions.users.list,
    Permissions.users.update,
    Permissions.users.delete,
    // Campaigns
    Permissions.campaigns.create,
    Permissions.campaigns.list,
    Permissions.campaigns.update,
    Permissions.campaigns.delete,
    // Stages
    Permissions.stages.create,
    Permissions.stages.list,
    Permissions.stages.update,
    Permissions.stages.delete,
    // Participants
    Permissions.participants.create,
    Permissions.participants.list,
    Permissions.participants.update,
    Permissions.participants.delete,
    // Categories
    Permissions.categories.create,
    Permissions.categories.list,
    Permissions.categories.update,
    Permissions.categories.delete,
    // Avaliations
    Permissions.avaliations.create,
    Permissions.avaliations.list,
    Permissions.avaliations.update,
    Permissions.avaliations.delete,
    // Permissions
    Permissions.permissions.create,
    Permissions.permissions.list,
    Permissions.permissions.update,
    Permissions.permissions.delete,
    // Roles
    Permissions.roles.create,
    Permissions.roles.list,
    Permissions.roles.update,
    Permissions.roles.delete,
    // User-Roles
    Permissions.userRoles.create,
    Permissions.userRoles.list,
    Permissions.userRoles.update,
    Permissions.userRoles.delete,

    Permissions.metrics.view,
    Permissions.ranking.view,
    Permissions.ranking.defineSelection,
    Permissions.reports.export,
  ],

  PARTICIPANT: [
    Permissions.posts.create,
    Permissions.categories.list,
    Permissions.posts.list,
    Permissions.participants.update,
  ],

  JUDGE: [
    Permissions.posts.list,
    Permissions.posts.update,
    Permissions.avaliations.create,
    Permissions.avaliations.list,
    Permissions.posts.updateStatus,
  ],

  VIEWER: [Permissions.posts.list, Permissions.avaliations.list],
};
