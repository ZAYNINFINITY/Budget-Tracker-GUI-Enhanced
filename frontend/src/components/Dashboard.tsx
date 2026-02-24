import { useEffect, useMemo, useState } from "react";
import type { FormEvent } from "react";

type Props = {
  username: string;
  onLogout: () => void;
};

type TransactionType = "income" | "expense";

type Transaction = {
  type: TransactionType;
  amount: number;
  category: string;
  place: string;
  date: string;
};

export default function Dashboard({ username, onLogout }: Props) {
  const [balance, setBalance] = useState(0);
  const [history, setHistory] = useState<Transaction[]>([]);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");

  const [txType, setTxType] = useState<TransactionType>("expense");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");
  const [place, setPlace] = useState("");
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));

  const incomeTotal = useMemo(
    () => history.filter((tx) => tx.type === "income").reduce((sum, tx) => sum + tx.amount, 0),
    [history]
  );
  const expenseTotal = useMemo(
    () => history.filter((tx) => tx.type === "expense").reduce((sum, tx) => sum + tx.amount, 0),
    [history]
  );

  const loadData = async () => {
    const [balanceRes, historyRes] = await Promise.all([fetch("/api/balance"), fetch("/api/history")]);
    const balanceJson = await balanceRes.json();
    const historyJson = await historyRes.json();
    setBalance(Number(balanceJson.balance || 0));
    setHistory((historyJson.history || []) as Transaction[]);
  };

  useEffect(() => {
    loadData().catch(() => setMessage("Could not load your budget data."));
  }, []);

  const submitTransaction = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setBusy(true);
    setMessage("");

    try {
      const response = await fetch("/api/transactions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: txType,
          amount: Number(amount),
          category,
          place,
          date,
        }),
      });

      const data = await response.json();
      if (!response.ok || !data.success) {
        setMessage(data.message || "Could not save transaction.");
        return;
      }

      setBalance(Number(data.balance || 0));
      setAmount("");
      setCategory("");
      setPlace("");
      setDate(new Date().toISOString().slice(0, 10));
      setMessage(`${txType === "income" ? "Income" : "Expense"} added.`);
      await loadData();
    } catch {
      setMessage("Network error. Please try again.");
    } finally {
      setBusy(false);
    }
  };

  const logout = async () => {
    await fetch("/api/logout", { method: "POST" });
    onLogout();
  };

  return (
    <div className="dashboard reveal">
      <header className="glass-card header">
        <div>
          <p className="eyebrow">Welcome back</p>
          <h1>{username}</h1>
        </div>
        <button type="button" className="ghost-btn" onClick={logout}>
          Logout
        </button>
      </header>

      <section className="metrics-grid">
        <article className="glass-card metric balance">
          <p>Current Balance</p>
          <h2>${balance.toFixed(2)}</h2>
        </article>
        <article className="glass-card metric income">
          <p>Total Income</p>
          <h3>${incomeTotal.toFixed(2)}</h3>
        </article>
        <article className="glass-card metric expense">
          <p>Total Expense</p>
          <h3>${expenseTotal.toFixed(2)}</h3>
        </article>
      </section>

      <section className="main-grid">
        <article className="glass-card">
          <h2>Add Transaction</h2>
          <form className="form-grid" onSubmit={submitTransaction}>
            <label>
              Type
              <select value={txType} onChange={(e) => setTxType(e.target.value as TransactionType)}>
                <option value="expense">Expense</option>
                <option value="income">Income</option>
              </select>
            </label>
            <label>
              Amount
              <input
                required
                min="0.01"
                step="0.01"
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="0.00"
              />
            </label>
            <label>
              Category
              <input
                required
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                placeholder="Food, Rent, Salary..."
              />
            </label>
            <label>
              Place
              <input required value={place} onChange={(e) => setPlace(e.target.value)} placeholder="Store or source" />
            </label>
            <label>
              Date
              <input required type="date" value={date} onChange={(e) => setDate(e.target.value)} />
            </label>
            <button className="primary-btn" type="submit" disabled={busy}>
              {busy ? "Saving..." : "Save Transaction"}
            </button>
            {message && <p className="form-message">{message}</p>}
          </form>
        </article>

        <article className="glass-card table-card">
          <h2>History</h2>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Type</th>
                  <th>Amount</th>
                  <th>Category</th>
                  <th>Place</th>
                  <th>Date</th>
                </tr>
              </thead>
              <tbody>
                {history.map((tx, index) => (
                  <tr key={`${tx.type}-${tx.date}-${tx.amount}-${index}`}>
                    <td>
                      <span className={`pill ${tx.type}`}>{tx.type}</span>
                    </td>
                    <td>${Number(tx.amount).toFixed(2)}</td>
                    <td>{tx.category}</td>
                    <td>{tx.place}</td>
                    <td>{tx.date}</td>
                  </tr>
                ))}
                {history.length === 0 && (
                  <tr>
                    <td colSpan={5} className="empty">
                      No transactions yet.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </article>
      </section>
    </div>
  );
}
