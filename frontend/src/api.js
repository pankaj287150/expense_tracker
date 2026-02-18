
const BASE_URL = "http://localhost:5000";

export async function getExpenses(category, sort) {
  let url = `${BASE_URL}/expenses`;
  const params = new URLSearchParams();

  if (category) params.append("category", category);
  if (sort) params.append("sort", sort);

  if ([...params].length) url += `?${params.toString()}`;

  const res = await fetch(url);
  return res.json();
}

export async function createExpense(data) {
  const res = await fetch(`${BASE_URL}/expenses`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });

  return res.json();
}