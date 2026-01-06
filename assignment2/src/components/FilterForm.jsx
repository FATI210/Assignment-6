
export default function FilterForm({ value, onChange }) {
  return (
    <form style={styles.form} onSubmit={(e) => e.preventDefault()}>
      <label style={styles.label}>
        Filter by title:
        <input
          style={styles.input}
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Type a keyword..."
        />
      </label>
    </form>
  );
}

const styles = {
  form: { marginTop: 12 },
  label: { display: "grid", gap: 8, fontSize: 14 },
  input: {
    padding: "10px 12px",
    borderRadius: 10,
    border: "1px solid #2a2a2a",
    background: "#0f0f0f",
    color: "white",
    outline: "none",
  },
};
