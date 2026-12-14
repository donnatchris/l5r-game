import assert from "node:assert/strict";
import { test } from "node:test";
import { Card } from "@l5r/game-engine/card";

const definition = {
  id: "definition-1",
  name: "Test card",
  type: "personality",
  deckType: "dynasty",
  images: { low: "card-small.webp", high: "card-large.webp" },
};

const initialState = {
  id: "card-1",
  cardDefinitionId: definition.id,
  ownerId: "player-1",
  controllerId: "player-2",
  bowed: false,
  faceUp: true,
};

test("exposes the card definition and initial state", () => {
  const card = new Card(definition, initialState);

  assert.equal(card.cardDefinition, definition);
  assert.equal(card.id, initialState.id);
  assert.equal(card.ownerId, initialState.ownerId);
  assert.equal(card.controllerId, initialState.controllerId);
  assert.equal(card.isBowed, initialState.bowed);
  assert.equal(card.isFaceUp, initialState.faceUp);
});

test("copies the state passed to the constructor", () => {
  const state = { ...initialState };
  const card = new Card(definition, state);

  state.controllerId = "player-3";
  card.bow();

  assert.equal(card.controllerId, initialState.controllerId);
  assert.equal(state.bowed, false);
});

test("bows and straightens the card", () => {
  const card = new Card(definition, initialState);

  card.bow();
  assert.equal(card.isBowed, true);

  card.straighten();
  assert.equal(card.isBowed, false);
});

test("hides a face-up card", () => {
  const card = new Card(definition, initialState);

  card.hide();

  assert.equal(card.isFaceUp, false);
});

test("reveals a face-down card", () => {
  const card = new Card(definition, { ...initialState, faceUp: false });

  card.reveal();

  assert.equal(card.isFaceUp, true);
});

test("changes controller and resets control to the owner", () => {
  const card = new Card(definition, initialState);

  card.changeController("player-3");
  assert.equal(card.controllerId, "player-3");
  assert.equal(card.ownerId, initialState.ownerId);

  card.resetController();
  assert.equal(card.controllerId, initialState.ownerId);
});

test("returns independent snapshots of the current state", () => {
  const card = new Card(definition, initialState);
  const snapshot = card.toSnapeshot();

  assert.deepEqual(snapshot, initialState);

  card.bow();
  snapshot.controllerId = "player-3";

  assert.equal(snapshot.bowed, false);
  assert.deepEqual(card.toSnapeshot(), { ...initialState, bowed: true });
});
