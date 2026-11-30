// Production is served from a single domain; nginx proxies /api and /images to the backend.
export const environment = {
  apiBaseUrl: window.location.origin,
};
