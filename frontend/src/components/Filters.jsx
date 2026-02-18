export default function Filters({ setCategory }) {
  return (
    <div>
      <input
        placeholder="Filter by category"
        onChange={(e) => setCategory(e.target.value)}
      />
    </div>
  );
}