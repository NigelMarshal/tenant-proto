import { afterEach, vi } from "vitest";
import { cleanup } from "@testing-library/react";

//antd asks for the screen size, which jsdom does not know
window.matchMedia = (query) => ({
  matches: false,
  media: query,
  addListener: () => {},
  removeListener: () => {},
});

afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
});
