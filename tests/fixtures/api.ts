import { test as base } from "@playwright/test";
import { UserApi } from "../../core/api/clients/userApi";

export const test = base.extend<{ userApi: UserApi }>({
  userApi: async ({ request }, use) => {
    await use(new UserApi(request));
  },
});

export { expect } from "@playwright/test";
