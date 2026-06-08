import SvgIcon from "@/utils/SvgIcon";
import { useEffect, useState } from "react";

const MoonLight = () => {
  const [darkMode, setDarkMode] = useState<boolean>();

  useEffect(() => {
    const mode = localStorage.getItem("mode-cuba");
    setDarkMode(mode === "dark-only" ? false : true);
  }, []);

  const DarkModeHandler = () => {
    if (darkMode) {
      document.body.classList.remove("light-only");
      document.body.classList.add("dark-only");
      localStorage.setItem("mode-cuba", "dark-only");
      setDarkMode(!darkMode);
    } else {
      document.body.classList.remove("dark-only");
      document.body.classList.add("light-only");
      localStorage.setItem("mode-cuba", "light-only");
      setDarkMode(!darkMode);
    }
  };

  return (
    <li>
      <div className={`mode ${darkMode ? "active" : ""}`} onClick={DarkModeHandler}>
        <SvgIcon iconId="moon" />
      </div>
    </li>
  );
};

export default MoonLight;
