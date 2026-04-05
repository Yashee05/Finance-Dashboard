import Dashboard from "./pages/Dashboard";
import Transactions from "./pages/Transactions";
import RoleSwitcher from "./components/RoleSwitcher";
import Charts from "./components/Charts";
import Insights from "./components/Insights";
import AddTransaction from "./components/AddTransaction";
import DarkModeToggle from "./components/DarkModeToggle";

function App() {
  return (
    <div className="min-h-screen bg-gray-100 dark:bg-[#121212] p-6 dark:text-[#E0E0E0]">
      <div className="animate-fadeIn">
        <div className="flex justify-end mb-4">
          <DarkModeToggle />
        </div>

        <RoleSwitcher />
        <Dashboard />
        <AddTransaction />
        <Charts />
        <Insights />
        <Transactions />
      </div>
    </div>
  );
}

export default App;
