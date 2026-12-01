
import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [people, setPeople] = useState(["Manikandan", "Priya", "Yasar", "Fayas", "Surya", "Sriram" ]);
  const [newPerson, setNewPerson] = useState("");

  const [expenses, setExpenses] = useState(() => {
    const saved = localStorage.getItem("spliteasy-expenses");
    return saved ? JSON.parse(saved) : [];
  });

  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");
  const [paidBy, setPaidBy] = useState("Aman");

  useEffect(() => {
    localStorage.setItem("spliteasy-expenses", JSON.stringify(expenses));
  }, [expenses]);

  const totalSpent = expenses.reduce(
    (total, expense) => total + expense.amount,
    0
  );

  const equalShare = people.length
    ? totalSpent / people.length
    : 0;

  function addPerson() {
    const name = newPerson.trim();

    if (!name) return;
    if (people.length >= 6) {
      alert("Maximum 6 people allowed");
      return;
    }
    if (people.some(p => p.toLowerCase() === name.toLowerCase())) {
      alert("Person already exists");
      return;
    }

    setPeople([...people, name]);
    setNewPerson("");
  }

  function addExpense(e) {
    e.preventDefault();

    if (!description.trim() || Number(amount) <= 0 || !Number.isFinite(Number(amount))) {
      alert("Enter a valid description and amount");
      return;
    }

    setExpenses([
      ...expenses,
      {
        id: Date.now(),
        description: description.trim(),
        amount: Number(amount),
        paidBy
      }
    ]);

    setDescription("");
    setAmount("");
  }

  function deleteExpense(id) {
    setExpenses(expenses.filter(expense => expense.id !== id));
  }

  function getPaid(person) {
    return expenses
      .filter(expense => expense.paidBy === person)
      .reduce((total, expense) => total + expense.amount, 0);
  }

  function formatMoney(value) {
    return "₹" + value.toFixed(2);
  }

  return (
    <div className="app">

      <header className="header">
        <div className="logo">SplitEasy.</div>
        <p>Smart Expense Sharing</p>
      </header>

      <main className="container">

        <section className="welcome">
          <h1>Manage Expenses Together</h1>
          <p>Track shared expenses and settle up easily.</p>
        </section>

        <section className="card">
          <h2>👥 Group Members</h2>

          <div className="member-list">
            {people.map(person => (
              <span className="member" key={person}>
                {person}
              </span>
            ))}
          </div>

          <div className="add-person">
            <input
              type="text"
              placeholder="Enter person's name"
              value={newPerson}
              onChange={e => setNewPerson(e.target.value)}
              onKeyDown={e => e.key === "Enter" && addPerson()}
            />

            <button onClick={addPerson}>Add Person</button>
          </div>

          <small>{people.length} of 6 members</small>
        </section>

        <section className="summary-grid">

          <div className="summary-card">
            <p>Total Spent</p>
            <h2>{formatMoney(totalSpent)}</h2>
          </div>

          <div className="summary-card">
            <p>Members</p>
            <h2>{people.length}</h2>
          </div>

          <div className="summary-card">
            <p>Share Per Person</p>
            <h2>{formatMoney(equalShare)}</h2>
          </div>

        </section>

        <section className="card">
          <h2>➕ Add New Expense</h2>

          <form onSubmit={addExpense}>

            <label>Expense Description</label>
            <input
              type="text"
              placeholder="Example: Dinner, Travel, Shopping"
              value={description}
              onChange={e => setDescription(e.target.value)}
              required
            />

            <label>Amount (₹)</label>
            <input
              type="number"
              placeholder="Enter amount"
              min="0.01"
              step="0.01"
              value={amount}
              onChange={e => setAmount(e.target.value)}
              required
            />

            <label>Who Paid?</label>
            <select
              value={paidBy}
              onChange={e => setPaidBy(e.target.value)}
            >
              {people.map(person => (
                <option key={person} value={person}>
                  {person}
                </option>
              ))}
            </select>

            <button
              className="submit-btn"
              type="submit"
              disabled={people.length < 2}
            >
              Add Expense
            </button>

            {people.length < 2 && (
              <small>Add at least 2 members to record expenses.</small>
            )}

          </form>
        </section>

        <section className="card">
          <h2>📋 Expense History</h2>

          {expenses.length === 0 ? (
            <p className="empty">No expenses added yet.</p>
          ) : (
            expenses.map(expense => (
              <div className="expense-row" key={expense.id}>

                <div>
                  <strong>{expense.description}</strong>
                  <p>Paid by {expense.paidBy}</p>
                </div>

                <div className="expense-right">
                  <strong>{formatMoney(expense.amount)}</strong>
                  <button
                    className="delete-btn"
                    onClick={() => deleteExpense(expense.id)}
                  >
                    Delete
                  </button>
                </div>

              </div>
            ))
          )}
        </section>

        <section className="card">
          <h2>💰 Member Balances</h2>

          {people.map(person => {
            const paid = getPaid(person);
            const balance = paid - equalShare;

            return (
              <div className="balance-row" key={person}>
                <div>
                  <strong>{person}</strong>
                  <p>Paid: {formatMoney(paid)}</p>
                </div>

                <div className={balance >= 0 ? "positive" : "negative"}>
                  <strong>
                    {balance >= 0 ? "+" : "-"}
                    {formatMoney(Math.abs(balance))}
                  </strong>

                  <small>
                    {balance > 0
                      ? "Gets back"
                      : balance < 0
                      ? "Owes"
                      : "Settled"}
                  </small>
                </div>
              </div>
            );
          })}
        </section>

      </main>

      <footer>
        <p>© 2026 SplitEasy | Expense Sharing Made Easy</p>
      </footer>

    </div>
  );
}

export default App;
