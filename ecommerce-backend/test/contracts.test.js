import assert from 'node:assert/strict';
import { test } from 'node:test';
import { defaultProducts } from '../defaultData/defaultProducts.js';
import { defaultOrders } from '../defaultData/defaultOrders.js';
import { parseOrderTimeBounds } from '../utils/orderTimeBounds.js';

test('default product data satisfies the product API contract', () => {
  assert.ok(defaultProducts.length > 0, 'the catalog must have visible products');
  for (const product of defaultProducts) {
    assert.equal(typeof product.name, 'string');
    assert.equal(typeof product.priceCents, 'number');
    assert.ok(Array.isArray(product.keywords));
    assert.equal(typeof product.rating?.stars, 'number');
  }
});

test('default orders satisfy the order API contract', () => {
  assert.ok(defaultOrders.length > 0, 'the demo must have an order for the orders journey');
  for (const order of defaultOrders) {
    assert.equal(typeof order.orderTimeMs, 'number');
    assert.equal(typeof order.totalCostCents, 'number');
    assert.ok(Array.isArray(order.products));
    for (const product of order.products) {
      assert.equal(typeof product.productId, 'string');
      assert.equal(typeof product.quantity, 'number');
      assert.equal(typeof product.estimatedDeliveryTimeMs, 'number');
    }
  }
});

test('order time bounds reject invalid values and preserve inclusive ranges', () => {
  assert.deepEqual(parseOrderTimeBounds({ from: '1000', to: '2000' }), {
    bounds: { from: 1000, to: 2000 }
  });
  assert.match(parseOrderTimeBounds({ from: 'not-a-number' }).error, /from/);
  assert.match(parseOrderTimeBounds({ to: '' }).error, /to/);
  assert.match(parseOrderTimeBounds({ from: '2000', to: '1000' }).error, /less than or equal/);
});
