
import { useEffect, useState } from "react";
import { getExpenses } from "./api";
import ExpenseForm from "./components/ExpenseForm";
import ExpenseTable from "./components/ExpenseTable";
import Filters from "./components/Filters";

export default function App() {
  const [expenses, setExpenses] = useState([]);
  const [category, setCategory] = useState("");

  async function loadExpenses() {
    const data = await getExpenses(category, "date_desc");
    setExpenses(data);
  }

  useEffect(() => {
    loadExpenses();
  }, [category]);

  const total = expenses.reduce((sum, e) => sum + e.amount, 0);

  return (
     <div style={{ padding: 20 }}>
      <h2>Expense Tracker</h2>

      <ExpenseForm onCreated={loadExpenses} />
      <Filters setCategory={setCategory} />

      <h3>Total: ₹{total.toFixed(2)}</h3>

      <ExpenseTable expenses={expenses} />
    </div>
  );
}