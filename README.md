# Bivrotha monorepo quickstart

A pnpm workspace in which one tracking plan types the events of a web app, an API and a mobile app.

## What it shows

1. **One plan.** `packages/tracking/schemas/*.schema.json` is the tracking plan. `bivrotha generate` writes `packages/tracking/src/bivrotha-events.d.ts`, one file that types `track()` for `@bivrotha/sdk`, `@bivrotha/node` and `@bivrotha/react-native`.
2. **Three apps.** `apps/web`, `apps/api` and `apps/mobile` import the types from `@example/tracking`; `track("sigup", {})` is a compile error in each.
3. **One check per app.** Each app has a `check:events` script, `bivrotha generate <schemas> --check src`, that fails when its code tracks an event with no schema. CI runs all three.
4. **One config file.** `bivrotha.yaml` is planned on pull requests and applied on merge by the config action (`.github/workflows/bivrotha.yml`).

## Run

```sh
pnpm install
pnpm generate          # rewrites packages/tracking/src/bivrotha-events.d.ts
pnpm typecheck
pnpm check:events
```

## Environment

| Variable | Meaning |
| --- | --- |
| `BIVROTHA_PROPERTY_ID` | Property id of the API (`apps/api`) |
| `BIVROTHA_API_KEY` | Property secret of the API (`bvk_...`, keep private) |
| `BIVROTHA_TEST` | `1` marks every call as a test call (CI sets it) |
