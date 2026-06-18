import axios from "axios";

/**
 * Falls back to "" (relative URLs) so axios calls go through Create React
 * App's dev-server proxy (see package.json -> "proxy") and never hit a CORS
 * wall in development. Set REACT_APP_API_URL to an absolute URL for a real
 * deployment, when calling a Dockerized backend, or if you'd rather configure
 * CORS on the API itself.
 */
const baseURL = process.env.REACT_APP_API_URL ?? "";

export const httpClient = axios.create({
  baseURL,
  headers: {
    "Content-Type": "application/json",
  },
});
