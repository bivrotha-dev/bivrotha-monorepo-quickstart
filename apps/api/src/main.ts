import { bv, signedUp } from "./track.ts";

const sent = await signedUp("user_123", "free", process.env.EVENT_ID);
await bv.shutdown(); // sends what is queued
console.log(sent ? "sent" : "not sent");
