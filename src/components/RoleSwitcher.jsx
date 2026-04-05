import { useContext } from "react";
import { FinanceContext } from "../context/FinanceContext";

const RoleSwitcher = () => {
  const { role, setRole } = useContext(FinanceContext);

  return (
    <div className="mb-6">
      <label className="mr-2 font-semibold">Select Role:</label>

      <select
        className="p-2 dark:bg-[#656464] dark:text-[#E0E0E0] border rounded-lg"
        value={role}
        onChange={(e) => setRole(e.target.value)}
      >
        <option value="viewer">Viewer</option>
        <option value="admin">Admin</option>
      </select>
    </div>
  );
};

export default RoleSwitcher;
