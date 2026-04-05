import { useContext, useState } from "react";
import { FinanceContext } from "../context/FinanceContext";

const AddTransaction = () => {
  const { addTransaction } = useContext(FinanceContext);

  const [form, setForm] = useState({
    date: "",
    category: "",
    amount: "",
    type: "expense",
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    addTransaction({
      ...form,
      id: Date.now(),
      amount: Number(form.amount),
    });

    setForm({
      date: "",
      category: "",
      amount: "",
      type: "expense",
    });
  };

  return (
    <div className="bg-white dark:bg-[#444444] p-6 rounded-xl shadow mt-8">
      <h2 className="text-xl font-bold mb-4">Add Transaction</h2>

      <form onSubmit={handleSubmit} className="grid md:grid-cols-4 gap-4">
        <input
          type="date"
          required
          className="p-2 dark:border-[#444444] dark:bg-[#656464] dark:text-[#E0E0E0] border rounded"
          value={form.date}
          onChange={(e) => setForm({ ...form, date: e.target.value })}
        />

        <input
          type="text"
          placeholder="Category"
          required
          className="p-2 dark:border-[#444444] dark:bg-[#656464] dark:text-[#E0E0E0] border rounded"
          value={form.category}
          onChange={(e) => setForm({ ...form, category: e.target.value })}
        />

        <input
          type="number"
          placeholder="Amount"
          required
          className="p-2 dark:border-[#444444] dark:bg-[#656464] dark:text-[#E0E0E0] border rounded"
          value={form.amount}
          onChange={(e) => setForm({ ...form, amount: e.target.value })}
        />

        <select
          className="p-2 dark:border-[#444444] dark:bg-[#656464] dark:text-[#f0ecec] border rounded"
          value={form.type}
          onChange={(e) => setForm({ ...form, type: e.target.value })}
        >
          <option value="expense">Expense</option>
          <option value="income">Income</option>
        </select>

        <button className="bg-blue-500 dark:bg-[#121212] text-white p-2 rounded md:col-span-4 dark:hover:bg-[#1e1e1e] hover:shadow-xl hover:bg-blue-700">
          Add Transaction
        </button>
      </form>
    </div>
  );
};

export default AddTransaction;
