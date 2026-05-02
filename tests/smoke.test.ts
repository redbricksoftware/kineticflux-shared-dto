describe('shared-dto smoke', () => {
  it('module loads', async () => {
    const mod = await import('../src/index');
    expect(mod).toBeDefined();
  });
});
