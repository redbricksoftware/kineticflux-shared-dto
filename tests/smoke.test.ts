describe('shared-dto smoke', () => {
  it('module loads and exports the auth surface', async () => {
    const mod = await import('../src/index.js');
    expect(mod).toBeDefined();
    // entities
    expect(mod.User).toBeDefined();
    expect(mod.Organization).toBeDefined();
    expect(mod.Role).toBeDefined();
    expect(mod.Permission).toBeDefined();
    expect(mod.RolePermission).toBeDefined();
    expect(mod.RoleMembership).toBeDefined();
    expect(mod.RefreshTokenSession).toBeDefined();
    // enums + shared
    expect(mod.PermissionENUM).toBeDefined();
    expect(mod.RoleENUM).toBeDefined();
    expect(mod.StandardFields).toBeDefined();
    // Phase 2 DTOs
    expect(mod.LoginDTO).toBeDefined();
    expect(mod.LoginResponseDTO).toBeDefined();
    expect(mod.RefreshTokenRequestDTO).toBeDefined();
    expect(mod.ChangePasswordDTO).toBeDefined();
    expect(mod.UpdateProfileDTO).toBeDefined();
    expect(mod.UserAccessResponseDTO).toBeDefined();
    expect(mod.ProfileResponseDTO).toBeDefined();
    expect(mod.CreateUserDTO).toBeDefined();
    expect(mod.UpdateUserDTO).toBeDefined();
    expect(mod.GrantPlatformRoleDTO).toBeDefined();
    expect(mod.CreateOrganizationDTO).toBeDefined();
    expect(mod.UpdateOrganizationDTO).toBeDefined();
    expect(mod.CreateMembershipDTO).toBeDefined();
    expect(mod.UpdateMembershipDTO).toBeDefined();
    expect(mod.Flow).toBeDefined();
    expect(mod.FlowRun).toBeDefined();
    expect(mod.CreateFlowDTO).toBeDefined();
    expect(mod.UpdateFlowDTO).toBeDefined();
    expect(mod.CreateFlowRunDTO).toBeDefined();
    // rateLimits namespace
    expect(mod.CurrentRateLimitDTO).toBeDefined();
    expect(mod.ConnectorRateLimit).toBeDefined();
    expect(mod.CreateConnectorRateLimitDTO).toBeDefined();
    expect(mod.UpdateConnectorRateLimitDTO).toBeDefined();
    expect(mod.SLIDING_WINDOW_LUA_SCRIPT).toBeDefined();
    expect(mod.SLIDING_WINDOW_READ_LUA_SCRIPT).toBeDefined();
    // RateLimiter and RateLimitReading are type-only — no runtime assertion needed
  });
});
