describe('shared-dto token-svc surface', () => {
  it('exports KF-specific DTOs from the root barrel and enums from @redbricksoftware/token-svc-sdk/types', async () => {
    const kfMod = await import('../../src/index.js');
    expect(kfMod.PostAdminUsageDTO).toBeDefined();
    expect(kfMod.PostConnectorUsageDTO).toBeDefined();
    expect(kfMod.PostAdminFlowComputeDTO).toBeDefined();
    expect(kfMod.FlowComputeEventDTO).toBeDefined();

    const sdkTypes = await import('@redbricksoftware/token-svc-sdk/types');
    expect(sdkTypes.TokenApiKeyScopeENUM).toBeDefined();
    expect(sdkTypes.TokenAlertThresholdENUM).toBeDefined();
    expect(sdkTypes.TokenBillingExportStatusENUM).toBeDefined();
    expect(sdkTypes.TokenBudgetBlockerENUM).toBeDefined();
    expect(sdkTypes.BillingModeENUM).toBeDefined();
    expect(sdkTypes.CreditBillingPeriodENUM).toBeDefined();
    expect(sdkTypes.CreditCapWindowENUM).toBeDefined();
    expect(sdkTypes.CreditGrantSourceENUM).toBeDefined();
    expect(sdkTypes.CreditOverageStatusENUM).toBeDefined();
  });
});
