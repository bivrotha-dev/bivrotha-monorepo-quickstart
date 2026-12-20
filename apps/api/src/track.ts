import { Bivrotha } from "@bivrotha/node";
import type { Events } from "@example/tracking";

export type ApiEvent = keyof Events;

// BIVROTHA_API_KEY, BIVROTHA_PROPERTY_ID and BIVROTHA_TEST come from the environment.
export const bv = new Bivrotha();

export function signedUp(accountId: string, plan: "free" | "pro", eventId?: string) {
  return bv.withConsent(["analytics"]).track("signup", { plan }, { accountId }, { eventId });
}
