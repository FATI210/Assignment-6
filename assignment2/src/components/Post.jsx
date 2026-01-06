

export default function Post({ title, body }) {
  return (
    <article style={styles.card}>
      <h3 style={styles.title}>{title}</h3>
      <p style={styles.body}>{body}</p>
    </article>
  );
}

const styles = {
  card: {
    border: "1px solid #2a2a2a",
    borderRadius: 10,
    padding: 12,
    background: "#141414",
  },
  title: { margin: "0 0 8px", fontSize: 16, textTransform: "capitalize" },
  body: { margin: 0, opacity: 0.85, lineHeight: 1.5 },
};
