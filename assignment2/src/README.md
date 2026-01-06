# Assignment 2 - Post Dashboard

## Structure
- `src/api/postsApi.js` : fetchPosts() (data fetching only)
- `src/reducer/postsReducer.js` : async state reducer (loading/error/posts)
- `src/components/*` : presentational components + controlled form
- `src/App.jsx` : useReducer + useEffect fetch + derived filtering

## Notes / Challenges
- Used AbortController in useEffect cleanup to avoid memory leaks.
- Kept filtering as derived state (computed during render), not stored in state.
