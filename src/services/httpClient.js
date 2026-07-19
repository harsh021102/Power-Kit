import axios from 'axios';
import { CONTENT_BASE_URL } from '../constants/config';

/**
 * Shared HTTP client for content delivery.
 * All content requests go through this instance, so pointing the app at a
 * remote store (Supabase / Firebase / R2 / S3) is a one-line baseURL change.
 */
export const httpClient = axios.create({
  baseURL: CONTENT_BASE_URL,
  timeout: 15000,
});

/** Normalize axios errors into a single user-friendly Error. */
httpClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status;
    const message =
      status === 404
        ? 'The requested content was not found.'
        : 'Unable to load content. Please check your connection and try again.';
    return Promise.reject(Object.assign(new Error(message), { status, cause: error }));
  }
);
