import { useContext, useState } from "react";
import { FinanceContext } from "../context/FinanceContext";

const Transactions = () => {
  const { transactions, role, deleteTransaction, updateTransaction } =
    useContext(FinanceContext);
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("");
  const [filterType, setFilterType] = useState("");

  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({
    category: "",
    amount: "",
  });

  const filteredTransactions = transactions
    .filter((t) => t.category.toLowerCase().includes(search.toLowerCase()))
    .filter((t) => {
      if (filterType === "") return true;
      return t.type === filterType;
    })
    .sort((a, b) => {
      if (sortBy === "amount") {
        return b.amount - a.amount;
      }
      if (sortBy === "date") {
        return new Date(b.date) - new Date(a.date);
      }
      if (sortBy === "category") {
        return a.category.localeCompare(b.category);
      }
      return 0;
    });

  return (
    <div className="mt-8">
      <h2 className="text-2xl font-bold mb-4">Transactions</h2>

      <input
        type="text"
        placeholder="Search..."
        className="mb-4 p-2 dark:bg-[#656464] dark:text-[#E0E0E0] border rounded-lg w-full md:w-1/3"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <div className="flex gap-4 mb-4">
        <select
          className="p-2 dark:bg-[#656464] dark:text-[#E0E0E0] border rounded-lg shadow-sm"
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
        >
          <option value="">Sort By</option>
          <option value="date">Date</option>
          <option value="amount">Amount</option>
          <option value="category">Category</option>
        </select>

        <select
          className="p-2 dark:bg-[#656464] dark:text-[#E0E0E0] border rounded-lg"
          value={filterType}
          onChange={(e) => setFilterType(e.target.value)}
        >
          <option value="">All</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>
      </div>
      <div className="bg-white dark:bg-[#656464] rounded-xl shadow">
        <table className="w-full">
          <thead className="bg-gray-200 dark:bg-[#444444]">
            <tr>
              <th className="p-3 text-left">Date</th>
              <th className="p-3 text-left">Category</th>
              <th className="p-3 text-left">Amount</th>
              <th className="p-3 text-left">Type</th>
              {role === "admin" && <th className="p-3 text-left">Actions</th>}
            </tr>
          </thead>

          <tbody>
            {filteredTransactions.length === 0 ? (
              <tr>
                <td
                  colSpan="5"
                  className="text-center p-6 text-gray-500 dark:text-[#E0E0E0]"
                >
                  No transactions found
                </td>
              </tr>
            ) : (
              filteredTransactions.map((t) => (
                <tr
                  key={t.id}
                  className="border-t hover:bg-gray-200 dark:hover:bg-[#444444] transition"
                >
                  <td className="p-3">{t.date}</td>
                  <td className="p-3">
                    {editingId === t.id ? (
                      <input
                        placeholder="Category"
                        value={editForm.category || ""}
                        onChange={(e) =>
                          setEditForm({ ...editForm, category: e.target.value })
                        }
                        className="border p-1 rounded"
                      />
                    ) : (
                      t.category || "-"
                    )}
                  </td>
                  <td className="p-3">
                    {editingId === t.id ? (
                      <input
                        value={editForm.amount || ""}
                        onChange={(e) =>
                          setEditForm({ ...editForm, amount: e.target.value })
                        }
                        className="border p-1 rounded"
                      />
                    ) : (
                      `₹${t.amount}`
                    )}
                  </td>
                  <td
                    className={`p-3 ${
                      t.type === "income"
                        ? "text-green-600 dark:text-green-200"
                        : "text-red-500 dark:text-red-300"
                    }`}
                  >
                    {t.type}
                  </td>

                  {role === "admin" && (
                    <td className="p-3">
                      <div className="flex gap-2">
                        {editingId === t.id ? (
                          <button
                            className="px-3 py-1 bg-green-500 dark:bg-[#285A48] text-white shadow-md rounded-2xl hover:shadow-lg"
                            onClick={() => {
                              updateTransaction({
                                ...t,
                                category: editForm.category,
                                amount: Number(editForm.amount),
                              });
                              setEditingId(null);
                            }}
                          >
                            Save
                          </button>
                        ) : (
                          <button
                            className="px-3 py-1 bg-blue-500 dark:bg-blue-400 dark:hover:bg-blue-500 text-white shadow-md rounded-2xl hover:shadow-lg hover:bg-blue-700 transition"
                            onClick={() => {
                              setEditingId(t.id);
                              setEditForm({
                                category: t.category,
                                amount: t.amount,
                              });
                            }}
                          >
                            Edit
                          </button>
                        )}

                        <button
                          className="px-3 py-1 bg-red-500 dark:bg-red-400 dark:hover:bg-red-500 text-white rounded-2xl shadow-md hover:shadow-lg hover:bg-red-600 transition"
                          onClick={() => deleteTransaction(t.id)}
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  )}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Transactions;
