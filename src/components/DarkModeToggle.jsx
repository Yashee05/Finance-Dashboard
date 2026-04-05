import { useEffect, useState } from "react";

const DarkModeToggle = () => {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    if (dark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [dark]);

  return (
    <div
      onClick={() => setDark(!dark)}
      className="flex items-center cursor-pointer 
      bg-gray-200 dark:bg-[#444444] 
      rounded-full p-1 w-36 transition"
    >
      <div
        className={`flex items-center justify-center 
        w-16 h-8 rounded-full 
        bg-white dark:bg-[#121212] 
        shadow-md transition-all
        ${dark ? "translate-x-16" : "translate-x-0"}`}
      >
        {dark ? "🌙" : "☀️"}
      </div>

      <span className="text-xs ml-2 font-semibold hidden md:block">
        {dark ? "Dark" : "Night"}
      </span>
    </div>
  );
};

export default DarkModeToggle;
