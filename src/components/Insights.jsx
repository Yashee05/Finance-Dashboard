import { useContext } from "react";
import { FinanceContext } from "../context/FinanceContext";

const Insights = () => {
  const { transactions } = useContext(FinanceContext);
  const expenses = transactions.filter((t) => t.type === "expense");

  const categoryTotals = {};

  expenses.forEach((t) => {
    categoryTotals[t.category] = (categoryTotals[t.category] || 0) + t.amount;
  });

  const highestCategory = Object.keys(categoryTotals).reduce(
    (a, b) => (categoryTotals[a] > categoryTotals[b] ? a : b),
    Object.keys(categoryTotals)[0]
  );

  const monthlyTotals = {};

  transactions.forEach((t) => {
    const month = new Date(t.date).toLocaleString("default", {
      month: "short",
    });

    monthlyTotals[month] = (monthlyTotals[month] || 0) + t.amount;
  });

  const income = transactions
    .filter((t) => t.type === "income")
    .reduce((acc, t) => acc + t.amount, 0);

  const expense = transactions
    .filter((t) => t.type === "expense")
    .reduce((acc, t) => acc + t.amount, 0);

  const balance = income - expense;

  return (
    <div>
      <br />
      <br />
      <h2 className="text-2xl font-bold mb-6">Insights </h2>
      <div className="grid md:grid-cols-2 gap-6 mt-6">
        {/* Highest Spending */}
        <div className="bg-white dark:bg-[#444444] p-6 rounded-2xl hover:-translate-y-1 shadow hover:shadow-lg transition border-l-4 border-red-500">
          <h3 className="text-gray-500 dark:text-[#E0E0E0] text-sm font-medium">
            Highest Spending Category
          </h3>

          <div className="flex items-center justify-between mt-2">
            <p className="text-2xl font-bold text-red-500">{highestCategory}</p>
            <span className="text-3xl"></span>
          </div>
        </div>

        {/* Monthly Comparison */}
        <div className="bg-white dark:bg-[#444444] hover:-translate-y-1 p-6 rounded-2xl shadow hover:shadow-lg transition border-l-4 border-blue-500">
          <h3 className="text-gray-500 dark:text-[#E0E0E0] text-sm font-medium mb-3">
            Monthly Comparison
          </h3>

          {Object.keys(monthlyTotals).length === 0 ? (
            <p className="text-gray-500">No data available</p>
          ) : (
            Object.entries(monthlyTotals).map(([month, amount]) => (
              <div
                key={month}
                className="flex justify-between items-center py-1"
              >
                <span className="font-medium">{month}</span>
                <span className="font-semibold text-gray-700">₹{amount}</span>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default Insights;
