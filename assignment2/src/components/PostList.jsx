

import Post from "./Post.jsx";

export default function PostList({ posts }) {
  return (
    <section style={styles.list}>
      {posts.map((p) => (
        <Post key={p.id} title={p.title} body={p.body} />
      ))}
    </section>
  );
}

const styles = {
  list: {
    display: "grid",
    gap: 12,
    marginTop: 16,
  },
};
