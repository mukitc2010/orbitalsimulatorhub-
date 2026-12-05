/** Request and response shapes the Netlify adapter passes to a handler. */
export type ApiRequest = {
  method?: string;
  body?: unknown;
  query?: Record<string, string | undefined>;
};

export type ApiResponse = {
  setHeader(name: string, value: string): ApiResponse;
  status(code: number): ApiResponse;
  json(value: unknown): ApiResponse;
  end(): ApiResponse;
};
