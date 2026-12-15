import { Zone } from "./zone.ts";
import type { TZoneState } from "@l5r/shared/types/zone";

export class Province extends Zone {
  private _strength: number;

  constructor(
    id: string,
    state: TZoneState,
    strength: number,
  ) {
    super(id, "province", state);
    this._strength = strength;
  }

  get strength(): number {
    return this._strength;
  }

  public setStrength(strength: number): void {
    this._strength = strength;
  }

  public override toSnapshot() {
	return {
		...super.toSnapshot(),
		strength: this._strength,
	}
  }

}
