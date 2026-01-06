

import { useEffect, useReducer, useState } from "react";
import { fetchPosts } from "./api/postsApi.js";
import { initialState, postsReducer } from "./reducer/postsReducer.js";
import PostList from "./components/PostList.jsx";
import FilterForm from "./components/FilterForm.jsx";

export default function App() {
  const [state, dispatch] = useReducer(postsReducer, initialState);
  const [filter, setFilter] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function load() {
      dispatch({ type: "FETCH_START" });

      try {
        const posts = await fetchPosts(controller.signal);
        dispatch({ type: "FETCH_SUCCESS", payload: posts });
      } catch (err) {
        // If we aborted, silently ignore
        if (err?.name === "AbortError") return;
        dispatch({
          type: "FETCH_ERROR",
          payload: err?.message || "Something went wrong while fetching posts.",
        });
      }
    }

    load();

    // cleanup: avoid memory leaks
    return () => controller.abort();
  }, []);

  const normalizedFilter = filter.trim().toLowerCase();

  // Derived state (computed during render)
  const visiblePosts =
    normalizedFilter.length === 0
      ? state.posts
      : state.posts.filter((p) =>
          String(p.title).toLowerCase().includes(normalizedFilter)
        );

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <header style={styles.header}>
          <h1 style={styles.h1}>Post Dashboard</h1>
          <p style={styles.sub}>
            useEffect + useReducer + fetch, with loading/error/empty states.
          </p>
        </header>

        <FilterForm value={filter} onChange={setFilter} />

        {/* Loading */}
        {state.loading && (
          <div style={styles.infoBox}>Loading posts...</div>
        )}

        {/* Error */}
        {!state.loading && state.error && (
          <div style={{ ...styles.infoBox, ...styles.errorBox }}>
            {state.error}
          </div>
        )}

        {/* Empty */}
        {!state.loading && !state.error && visiblePosts.length === 0 && (
          <div style={styles.infoBox}>No posts found.</div>
        )}

        {/* List */}
        {!state.loading && !state.error && visiblePosts.length > 0 && (
          <PostList posts={visiblePosts} />
        )}
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "#0b0b0b",
    color: "white",
    padding: 20,
  },
  container: {
    maxWidth: 900,
    margin: "0 auto",
    border: "1px solid #1f1f1f",
    borderRadius: 14,
    padding: 18,
    background: "#101010",
  },
  header: { marginBottom: 6 },
  h1: { margin: 0, fontSize: 28 },
  sub: { margin: "6px 0 0", opacity: 0.8 },
  infoBox: {
    marginTop: 14,
    padding: 12,
    borderRadius: 12,
    border: "1px solid #2a2a2a",
    background: "#121212",
  },
  errorBox: {
    border: "1px solid #5a1a1a",
    background: "#1a0f0f",
  },
};
