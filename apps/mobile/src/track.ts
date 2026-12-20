import type { Bivrotha } from "@bivrotha/react-native";
import type { Events } from "@example/tracking";

export type MobileEvent = keyof Events;

export function openWishlist(bv: Bivrotha, listId: string) {
  return bv.track("wishlist_opened", { list_id: listId });
}
