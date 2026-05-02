export enum RoleENUM {
  // Org-scoped (membership has organizationId)
  VIEWER = 'VIEWER',
  MEMBER = 'MEMBER',
  OPERATOR = 'OPERATOR',
  ADMIN = 'ADMIN',
  OWNER = 'OWNER',

  // Platform-scoped (membership has NULL organizationId)
  PLATFORM_ADMIN = 'PLATFORM_ADMIN',
  SUPER_ADMIN = 'SUPER_ADMIN',
}
