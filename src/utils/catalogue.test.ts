import test from 'node:test';
import assert from 'node:assert/strict';
import { SHIRT_PRODUCTS, TROUSER_PRODUCTS, ALL_PRODUCTS } from '../data/products';
import {
  addOrIncrementCartItem,
  addPairToCart,
  formatProductPrice,
  removeCartItem,
  searchCatalogue,
  summarizeCart,
  updateCartItemQuantity,
  validateEmailAddress,
} from './catalogue';

test('formatProductPrice renders placeholder when null and INR currency when set', () => {
  assert.equal(formatProductPrice(null), 'Price Pending Confirmation');
  assert.match(formatProductPrice(6500), /6,500/);
});

test('addOrIncrementCartItem adds new items and increments matching key', () => {
  const pine = SHIRT_PRODUCTS[0];
  let cart = addOrIncrementCartItem([], pine, 'M', 1);
  assert.equal(cart.length, 1);
  assert.equal(cart[0].quantity, 1);

  cart = addOrIncrementCartItem(cart, pine, 'M', 2);
  assert.equal(cart.length, 1);
  assert.equal(cart[0].quantity, 3);

  cart = addOrIncrementCartItem(cart, pine, 'L', 1);
  assert.equal(cart.length, 2);
});

test('addPairToCart bundles shirt and trouser with matching pairGroupId', () => {
  const camel = SHIRT_PRODUCTS[1];
  const trouser = TROUSER_PRODUCTS[0];
  const cart = addPairToCart([], camel, 'L', trouser, '32', 1);

  assert.equal(cart.length, 2);
  assert.equal(cart[0].productId, camel.id);
  assert.equal(cart[1].productId, trouser.id);
  assert.ok(cart[0].pairGroupId);
  assert.equal(cart[0].pairGroupId, cart[1].pairGroupId);
});

test('updateCartItemQuantity removes item when quantity drops to 0 and summarizeCart computes totals', () => {
  const aubergine = SHIRT_PRODUCTS[2];
  const trouser = TROUSER_PRODUCTS[0];
  let cart = addPairToCart([], aubergine, 'M', trouser, '30', 1);

  const summaryPending = summarizeCart(cart);
  assert.equal(summaryPending.totalItems, 2);
  assert.equal(summaryPending.hasPendingPricing, true);
  assert.equal(summaryPending.confirmedSubtotalInr, 0);

  cart = updateCartItemQuantity(cart, cart[0].key, -1);
  assert.equal(cart.length, 1);

  cart = removeCartItem(cart, cart[0].key);
  assert.equal(cart.length, 0);
});

test('searchCatalogue filters across shirt colourways and trouser', () => {
  assert.equal(searchCatalogue(ALL_PRODUCTS, 'pine').length, 1);
  assert.equal(searchCatalogue(ALL_PRODUCTS, 'aubergine')[0].name, 'THE AUBERGINE');
  assert.equal(searchCatalogue(ALL_PRODUCTS, 'pleated')[0].category, 'trouser');
  assert.equal(searchCatalogue(ALL_PRODUCTS, '').length, ALL_PRODUCTS.length);
});

test('validateEmailAddress rejects invalid inputs and accepts valid emails', () => {
  assert.equal(validateEmailAddress(''), false);
  assert.equal(validateEmailAddress('not-an-email'), false);
  assert.equal(validateEmailAddress('client@bazavero.in'), true);
});
