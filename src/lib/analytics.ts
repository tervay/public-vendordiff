import { createAnalytics } from "@tervay/analytics";

type Events = {
  feed_filter: { type: string };
  webhook_submit: { type: string; new: boolean };
  webhook_test: undefined;
};

export const analytics = createAnalytics<Events>({
  site: "vendordiff",
  endpoint: "https://a.reca.lc/api/e",
});
