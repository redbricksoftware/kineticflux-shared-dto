describe('shared-dto smoke', () => {
  it('module loads and exports the auth surface', async () => {
    const mod = await import('../src/index');
    expect(mod).toBeDefined();
    expect(mod.User).toBeDefined();
    expect(mod.Organization).toBeDefined();
    expect(mod.Role).toBeDefined();
    expect(mod.Permission).toBeDefined();
    expect(mod.RolePermission).toBeDefined();
    expect(mod.RoleMembership).toBeDefined();
    expect(mod.RefreshTokenSession).toBeDefined();
    expect(mod.PermissionENUM).toBeDefined();
    expect(mod.RoleENUM).toBeDefined();
    expect(mod.StandardFields).toBeDefined();
    expect(mod.RunStatusENUM).toBeDefined();
    expect(mod.RunTriggerENUM).toBeDefined();
    expect(mod.RunPriorityTierENUM).toBeDefined();
  });
});
