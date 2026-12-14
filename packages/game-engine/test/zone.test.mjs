import assert from "node:assert/strict";
import { test } from "node:test";
import { Zone } from "../src/zone.ts";

const initialState = {
  id: "zone-1",
  ownerId: "player-1",
  cardIds: ["card-1", "card-2"],
};

test("exposes the zone identity, owner, and initial cards", () => {
  const zone = new Zone(initialState.id, "hand", initialState);

  assert.equal(zone.id, initialState.id);
  assert.equal(zone.type, "hand");
  assert.equal(zone.ownerId, initialState.ownerId);
  assert.equal(zone.count, 2);
  assert.equal(zone.isEmpty, false);
  assert.deepEqual(zone.getCardIds(), ["card-1", "card-2"]);
  assert.equal(zone.hasCard("card-1"), true);
  assert.equal(zone.hasCard("card-3"), false);
});

test("reports whether the zone is in play and temporary", () => {
  const cases = [
    { type: "hand", inPlay: false, temporary: false },
    { type: "home", inPlay: true, temporary: false },
    { type: "focusing", inPlay: false, temporary: true },
    { type: "battlefield", inPlay: true, temporary: true },
  ];

  for (const { type, inPlay, temporary } of cases) {
    const zone = new Zone(initialState.id, type, initialState);

    assert.equal(zone.inPlay, inPlay, type);
    assert.equal(zone.temporary, temporary, type);
  }
});

test("adds cards in insertion order and updates the empty state and count", () => {
  const zone = new Zone(initialState.id, "hand", {
    ...initialState,
    cardIds: [],
  });

  assert.equal(zone.isEmpty, true);
  assert.equal(zone.count, 0);

  zone.addCard("card-2");
  zone.addCard("card-1");

  assert.equal(zone.isEmpty, false);
  assert.equal(zone.count, 2);
  assert.equal(zone.hasCard("card-2"), true);
  assert.deepEqual(zone.getCardIds(), ["card-2", "card-1"]);
});

test("rejects a duplicate without changing the zone", () => {
  const zone = new Zone(initialState.id, "hand", initialState);

  assert.throws(() => zone.addCard("card-1"), /Card card-1 already in hand/);
  assert.equal(zone.count, 2);
  assert.deepEqual(zone.getCardIds(), ["card-1", "card-2"]);
});

test("copies the initial state and its list of cards", () => {
  const state = { ...initialState, cardIds: [...initialState.cardIds] };
  const zone = new Zone(state.id, "hand", state);

  state.ownerId = "player-2";
  state.cardIds.push("card-3");
  zone.addCard("card-4");

  assert.equal(zone.ownerId, "player-1");
  assert.deepEqual(zone.getCardIds(), ["card-1", "card-2", "card-4"]);
  assert.deepEqual(state.cardIds, ["card-1", "card-2", "card-3"]);
});

test("returns a copy of the card IDs", () => {
  const zone = new Zone(initialState.id, "hand", initialState);
  const cardIds = zone.getCardIds();

  cardIds.reverse();
  zone.addCard("card-3");

  assert.deepEqual(cardIds, ["card-2", "card-1"]);
  assert.deepEqual(zone.getCardIds(), ["card-1", "card-2", "card-3"]);
});

test("returns independent snapshots of the current zone state", () => {
  const zone = new Zone(initialState.id, "hand", initialState);
  const snapshot = zone.toSnapshot();

  assert.deepEqual(snapshot, {
    id: initialState.id,
    type: "hand",
    state: initialState,
  });

  zone.addCard("card-3");
  assert.deepEqual(snapshot.state.cardIds, ["card-1", "card-2"]);

  snapshot.state.ownerId = "player-2";
  snapshot.state.cardIds.push("card-4");
  assert.deepEqual(zone.toSnapshot(), {
    id: initialState.id,
    type: "hand",
    state: { ...initialState, cardIds: ["card-1", "card-2", "card-3"] },
  });
});
