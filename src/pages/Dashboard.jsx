import { useContext } from "react";
import { FinanceContext } from "../context/FinanceContext";

const Dashboard = () => {
  const { transactions } = useContext(FinanceContext);

  const income = transactions
    .filter((t) => t.type === "income")
    .reduce((acc, t) => acc + t.amount, 0);

  const expense = transactions
    .filter((t) => t.type === "expense")
    .reduce((acc, t) => acc + t.amount, 0);

  const balance = income - expense;

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Dashboard Overview</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-4">
        {/* Balance Card */}
        <div className="bg-white dark:bg-[#444444] p-6 rounded-2xl shadow hover:shadow-lg hover:-translate-y-1 dark:hover:shadow-lg dark:transition transition border-l-4 border-blue-600 dark:border-blue-300">
          <p className="text-gray-500 dark:text-[#E0E0E0]">Total Balance</p>
          <h3 className="text-2xl font-bold text-blue-600 dark:text-blue-300 mt-2">
            ₹{balance}
          </h3>
        </div>

        {/* Income Card */}
        <div className="bg-white dark:bg-[#444444] p-6 rounded-2xl shadow hover:shadow-xl hover:-translate-y-1 transition border-l-4 border-green-600 dark:border-green-300">
          <p className="text-gray-500 dark:text-[#E0E0E0]">Income</p>
          <h3 className="text-2xl font-bold text-green-600 dark:text-green-300 mt-2">
            ₹{income}
          </h3>
        </div>

        {/* Expense Card */}
        <div className="bg-white dark:bg-[#444444] p-6 rounded-2xl shadow hover:shadow-lg hover:-translate-y-1 transition border-l-4 border-red-500 dark:border-red-300">
          <p className="text-gray-500 dark:text-[#E0E0E0]">Expenses</p>
          <h3 className="text-2xl font-bold text-red-500 dark:text-red-300 mt-2">
            ₹{expense}
          </h3>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
