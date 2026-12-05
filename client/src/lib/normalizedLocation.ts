import { useCallback } from "react";
import { navigate, useLocationProperty, type LocationHook } from "wouter/use-location";
import { normalizePath } from "./normalizePath";

const currentPath = () => normalizePath(window.location.pathname);

/** wouter location hook that strips a trailing slash before route matching. */
export const useNormalizedLocation: LocationHook = () => {
  const path = useLocationProperty(currentPath, currentPath);
  const go = useCallback((to: string, options?: { replace?: boolean }) => {
    navigate(to, options);
  }, []);
  return [path, go];
};
