
export default function ExpenseTable({ expenses }) {
  return (
    <table border="1" cellPadding="8">
      <thead>
        <tr>
          <th>Date</th>
          <th>Category</th>
          <th>Description</th>
          <th>Amount</th>
        </tr>
      </thead>
      <tbody>
        {expenses.map((e) => (
          <tr key={e.id}>
            <td>{e.date}</td>
            <td>{e.category}</td>
            <td>{e.description}</td>
            <td>₹{e.amount.toFixed(2)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}