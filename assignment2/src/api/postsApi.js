

const POSTS_URL = "https://jsonplaceholder.typicode.com/posts";

export async function fetchPosts(signal) {
  const res = await fetch(POSTS_URL, { signal });

  if (!res.ok) {
    throw new Error(`Request failed: ${res.status} ${res.statusText}`);
  }

  const data = await res.json();
  return data;
}
