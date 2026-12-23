describe('shared-dto token-svc surface', () => {
  it('exports every DTO class and enum from the root barrel', async () => {
    const mod = await import('../../src/index.js');
    // enums
    expect(mod.TokenApiKeyScopeENUM).toBeDefined();
    expect(mod.TokenAlertThresholdENUM).toBeDefined();
    expect(mod.TokenBillingExportStatusENUM).toBeDefined();
    expect(mod.TokenBudgetBlockerENUM).toBeDefined();
    // org
    expect(mod.CreateOrgDTO).toBeDefined();
    expect(mod.UpdateOrgDTO).toBeDefined();
    expect(mod.OrgRowDTO).toBeDefined();
    // api keys
    expect(mod.CreateOrgApiKeyDTO).toBeDefined();
    expect(mod.OrgApiKeyIssuedDTO).toBeDefined();
    expect(mod.ApiKeyRowDTO).toBeDefined();
    // budget config
    expect(mod.UpdateOrgBudgetConfigDTO).toBeDefined();
    expect(mod.OrgBudgetConfigDTO).toBeDefined();
    // webhook config
    expect(mod.UpdateOrgWebhooksDTO).toBeDefined();
    expect(mod.OrgWebhooksDTO).toBeDefined();
    // catalog
    expect(mod.CreateLlmDTO).toBeDefined();
    expect(mod.LlmRowDTO).toBeDefined();
    expect(mod.CreateModelDTO).toBeDefined();
    expect(mod.ModelRowDTO).toBeDefined();
    expect(mod.SetModelPriceDTO).toBeDefined();
    expect(mod.ModelPriceRowDTO).toBeDefined();
    expect(mod.PublicLlmDTO).toBeDefined();
    expect(mod.PublicModelDTO).toBeDefined();
    expect(mod.PublicModelPriceDTO).toBeDefined();
    // usage
    expect(mod.PostUsageDTO).toBeDefined();
    expect(mod.UsageEventResponseDTO).toBeDefined();
    expect(mod.UsageEventRowDTO).toBeDefined();
    expect(mod.UsageBalancesDTO).toBeDefined();
    // budget check
    expect(mod.EstimateDTO).toBeDefined();
    expect(mod.BudgetCheckDTO).toBeDefined();
    expect(mod.BudgetVerdictDTO).toBeDefined();
    expect(mod.BudgetRemainingDTO).toBeDefined();
    // billing export
    expect(mod.TriggerBillingExportDTO).toBeDefined();
    expect(mod.BillingExportRunRowDTO).toBeDefined();
    expect(mod.BillingExportPayloadDTO).toBeDefined();
    expect(mod.BillingExportPeriodDTO).toBeDefined();
    expect(mod.BillingExportBreakdownRowDTO).toBeDefined();
    expect(mod.BillingExportLateUsageDTO).toBeDefined();
    expect(mod.BillingExportNotBilledDTO).toBeDefined();
  });
});
