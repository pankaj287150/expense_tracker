
import { useState } from "react";
import { createExpense } from "../api";

export default function ExpenseForm({ onCreated }) {
  const [form, setForm] = useState({
    amount: "",
    category: "",
    description: "",
    date: ""
  });

  async function handleSubmit(e) {
    e.preventDefault();

    await createExpense({
      ...form,
      amount: Number(form.amount)
    });

    setForm({ amount: "", category: "", description: "", date: "" });
    onCreated();
  }
  return (
    <form onSubmit={handleSubmit}>
      <input
        placeholder="Amount"
        type="number"
        value={form.amount}
        onChange={(e) => setForm({ ...form, amount: e.target.value })}
      />
      <input
        placeholder="Category"
        value={form.category}
        onChange={(e) => setForm({ ...form, category: e.target.value })}
      />
      <input
        placeholder="Description"
        value={form.description}
        onChange={(e) => setForm({ ...form, description: e.target.value })}
      />
      <input
      type="date"
        value={form.date}
        onChange={(e) => setForm({ ...form, date: e.target.value })}
      />
      <button type="submit">Add Expense</button>
    </form>
  );
}
