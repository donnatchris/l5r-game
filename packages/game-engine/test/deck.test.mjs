import assert from "node:assert/strict";
import { test } from "node:test";
import { Deck } from "../src/deck.ts";

const cardIds = ["card-1", "card-2", "card-3"];

function makeDeck(cards = cardIds) {
  return new Deck("deck-1", "dynasty-deck", {
    id: "deck-1",
    ownerId: "player-1",
    cardIds: cards,
  });
}

test("draws from the top until the deck is empty", () => {
  const deck = makeDeck();

  assert.equal(deck.draw(), "card-3");
  assert.equal(deck.count, 2);
  assert.equal(deck.hasCard("card-3"), false);
  assert.equal(deck.draw(), "card-2");
  assert.equal(deck.draw(), "card-1");
  assert.equal(deck.draw(), undefined);
  assert.equal(deck.isEmpty, true);
});

test("peeks from either end in order without changing the deck", () => {
  const deck = makeDeck();

  assert.deepEqual(deck.peekTop(), ["card-3"]);
  assert.deepEqual(deck.peekBottom(), ["card-1"]);

  const top = deck.peekTop(2);
  const bottom = deck.peekBottom(2);
  assert.deepEqual(top, ["card-3", "card-2"]);
  assert.deepEqual(bottom, ["card-1", "card-2"]);

  top.pop();
  bottom.push("other-card");
  assert.deepEqual(deck.getCardIds(), cardIds);
});

test("handles zero, oversized counts, and peeks into an empty deck", () => {
  const deck = makeDeck();
  const emptyDeck = makeDeck([]);

  assert.deepEqual(deck.peekTop(0), []);
  assert.deepEqual(deck.peekBottom(0), []);
  assert.deepEqual(deck.peekTop(10), ["card-3", "card-2", "card-1"]);
  assert.deepEqual(deck.peekBottom(10), cardIds);
  assert.deepEqual(emptyDeck.peekTop(), []);
  assert.deepEqual(emptyDeck.peekBottom(), []);
});

test("rejects invalid peek counts from either end", () => {
  const deck = makeDeck();

  for (const count of [-1, 1.5, NaN, Infinity, "2"]) {
    assert.throws(() => deck.peekTop(count), /Invalid card count/);
    assert.throws(() => deck.peekBottom(count), /Invalid card count/);
  }

  assert.deepEqual(deck.getCardIds(), cardIds);
});

test("inserts cards at the top and bottom of the deck", () => {
  const deck = makeDeck(["middle"]);

  deck.addToTop("top");
  deck.addToBottom("bottom");

  assert.deepEqual(deck.getCardIds(), ["bottom", "middle", "top"]);
  assert.equal(deck.count, 3);
  assert.equal(deck.draw(), "top");
});

test("rejects duplicate insertions at either end without changing the deck", () => {
  const deck = makeDeck();

  assert.throws(() => deck.addToTop("card-1"), /Card card-1 already in/);
  assert.throws(() => deck.addToBottom("card-3"), /Card card-3 already in/);
  assert.deepEqual(deck.getCardIds(), cardIds);
});

test("shuffles the cards using deterministic random values", (context) => {
  const deck = makeDeck();
  context.mock.method(Math, "random", () => 0);

  deck.shuffle();

  assert.deepEqual(deck.getCardIds(), ["card-2", "card-3", "card-1"]);
});

test("leaves empty and single-card decks unchanged when shuffling", () => {
  const emptyDeck = makeDeck([]);
  const singleCardDeck = makeDeck(["card-1"]);

  emptyDeck.shuffle();
  singleCardDeck.shuffle();

  assert.deepEqual(emptyDeck.getCardIds(), []);
  assert.deepEqual(singleCardDeck.getCardIds(), ["card-1"]);
});
