import test from 'node:test';
import assert from 'node:assert';
import { calculateApprenticeSalary } from '../utils/salary.js';

test('Calcul de rémunération - Apprenti < 18 ans, année 1', () => {
  const result = calculateApprenticeSalary(17, 1);
  assert.strictEqual(result.percentage, 27);
  assert.strictEqual(result.minSalary, 477.07);
});

test('Calcul de rémunération - Apprenti 20 ans, année 2', () => {
  const result = calculateApprenticeSalary(20, 2);
  assert.strictEqual(result.percentage, 51);
  assert.strictEqual(result.minSalary, 901.13);
});

test('Calcul de rémunération - Apprenti 26 ans', () => {
  const result = calculateApprenticeSalary(26, 1);
  assert.strictEqual(result.percentage, 100);
  assert.strictEqual(result.minSalary, 1766.92);
});

test('Isolation Multi-tenant (Simulation)', () => {
  const tenantA = 'tenant-a-id';
  const tenantB = 'tenant-b-id';
  
  const mockData = [
    { id: '1', tenantId: tenantA },
    { id: '2', tenantId: tenantB }
  ];

  const filterForA = mockData.filter(d => d.tenantId === tenantA);
  assert.strictEqual(filterForA.length, 1);
  assert.strictEqual(filterForA[0].id, '1');
  assert.ok(!filterForA.find(d => d.tenantId === tenantB), 'Les données du Tenant B ne doivent pas être visibles par A');
});
