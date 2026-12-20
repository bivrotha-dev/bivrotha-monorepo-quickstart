// The types of every event come from the tracking package: importing it brings its generated file in.
import { track } from "@bivrotha/sdk";
import type { Events } from "@example/tracking";

export type WebEvent = keyof Events;

export function pageView(path: string, title?: string): void {
  track("page_view", { path, title });
}
