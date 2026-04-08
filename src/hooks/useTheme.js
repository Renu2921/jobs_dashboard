// // src/hooks/useTheme.js

// import { useEffect, useState } from "react";

// export default function useTheme() {
//   const [dark, setDark] = useState(false);

//   useEffect(() => {
//     const saved = localStorage.getItem("theme");
//     if (saved === "dark") {
//       document.documentElement.classList.add("dark");
//       setDark(true);
//     }
//   }, []);

//   const toggleTheme = () => {
//     document.documentElement.classList.toggle("dark");
//     localStorage.setItem("theme", dark ? "light" : "dark");
//     setDark(!dark);
//   };

//   return { dark, toggleTheme };
// }