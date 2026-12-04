

export interface Environment {
  baseUrl: string;
  apiKey?: string;
  timeouts: number;
  retries?: number;
}

export const environments: Record<string, Environment> = {
  dev: {
    baseUrl: "https://reqres.in/api",
    apiKey: process.env.REQRES_API_KEY,
    timeouts: 10_000,
    retries: 3,
  },
  staging: {
    baseUrl: "https://reqres.in/api",
    apiKey: process.env.REQRES_API_KEY,
    timeouts: 10_000,
    retries: 3,
  },
};

export const getEnvironment = (): Environment => {
  const env = process.env.TEST_ENV || "dev";
  return environments[env] || environments.dev;
};
