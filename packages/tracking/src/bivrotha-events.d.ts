// Generated from the Bivrotha tracking plan. Do not edit; re-run `bivrotha generate`.

export type Events = {
  page_view: {
    path: string;
    title?: string;
  };
  signup: {
    plan: "free" | "pro";
  };
  wishlist_opened: {
    list_id: string;
  };
};

declare module "@bivrotha/sdk" {
  interface Register {
    events: Events;
  }
}

declare module "@bivrotha/node" {
  interface Register {
    events: Events;
  }
}

declare module "@bivrotha/react-native" {
  interface Register {
    events: Events;
  }
}
