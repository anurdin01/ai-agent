import { auth } from "./firebase";

/**
 * A wrapper around fetch that automatically appends the Firebase Auth token
 * to the Authorization header if the user is logged in.
 */
export async function fetchWithAuth(url: string, options: RequestInit = {}) {
  const user = auth.currentUser;
  
  const headers = new Headers(options.headers);
  
  if (user) {
    const token = await user.getIdToken();
    headers.set("Authorization", `Bearer ${token}`);
  }
  
  // Default to application/json if sending a body
  if (options.body && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }

  const config: RequestInit = {
    ...options,
    headers,
  };

  const response = await fetch(url, config);
  
  // Try to parse JSON safely
  let data = null;
  try {
    data = await response.json();
  } catch (e) {
    // Not JSON
  }

  if (!response.ok) {
    throw new Error(data?.error || response.statusText || "Request failed");
  }

  return data;
}
