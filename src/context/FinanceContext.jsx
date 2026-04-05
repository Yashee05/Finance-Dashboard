import { createContext, useState, useEffect } from "react";

export const FinanceContext = createContext();

const API_URL = "https://69d2cc1a336103955f8e6421.mockapi.io/api/transactions";

export const FinanceProvider = ({ children }) => {
  const [transactions, setTransactions] = useState([]);
  const [role, setRole] = useState("viewer");

  // Fetch Transactions
  useEffect(() => {
    fetch(API_URL)
      .then((res) => res.json())
      .then((data) => setTransactions(data));
  }, []);

  // Add Transaction
  const addTransaction = async (transaction) => {
    const res = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(transaction),
    });

    const data = await res.json();
    setTransactions([data, ...transactions]);
  };

  // Delete Transaction
  const deleteTransaction = async (id) => {
    await fetch(`${API_URL}/${id}`, {
      method: "DELETE",
    });

    setTransactions(transactions.filter((t) => t.id !== id));
  };

  // Update Transaction
  const updateTransaction = async (updatedTransaction) => {
    const res = await fetch(`${API_URL}/${updatedTransaction.id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(updatedTransaction),
    });

    const data = await res.json();

    setTransactions(transactions.map((t) => (t.id === data.id ? data : t)));
  };

  return (
    <FinanceContext.Provider
      value={{
        transactions,
        role,
        setRole,
        addTransaction,
        deleteTransaction,
        updateTransaction,
      }}
    >
      {children}
    </FinanceContext.Provider>
  );
};
