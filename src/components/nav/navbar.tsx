import React from "react";
import { Link } from "react-router-dom";
import { useLocation } from "react-router-dom";
import { useTheme } from "@/components/themes/ThemeProvider";
import { motion } from "framer-motion";
import { Sun, Moon } from "lucide-react";

type Nav = {
  id: number;
  title: string;
  link: string;
};

function Navigation() {
  const { isDark, setIsDark } = useTheme();
  const pathname = useLocation();
  console.log(pathname);
  const nav: Nav[] = [
    { id: 1, title: "Home", link: "/pages/home" },
    { id: 2, title: "Tutorial", link: "/pages/tutorial" },
    { id: 1, title: "About", link: "/pages/about" },
    { id: 2, title: "Contact", link: "/pages/contact" },
  ];

  return (
    <nav className="">
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center align-center mt-2">
        <div className="flex flex-2 font-bold text-2xl text-blue-600 justify-center">React</div>
        <ul
          className="flex flex-8 gap-6 py-4 justify-center md:justify-center
                      rounded-full backdrop-blur-2xl bg-white/30
                      border border-white/20 shadow-lg"
        >
          {nav.map((item) => {
            const isActive = pathname.pathname === item.link;
            return (
              <li key={item.id} className="relative">
                <Link
                  to={item.link}
                  className={`font-semibold transition-colors ${
                    isActive ? "text-blue-500" : " hover:text-blue-400"
                  }`}
                >
                  {item.title}
                </Link>

                {/* {isActive && (
                  <motion.div
                    layoutId="underline"
                    className="absolute left-0 right-0 -bottom-1 h-0.5 bg-blue-400 rounded-full"
                    transition={{ type: "spring", stiffness: 600, damping: 30 }}
                  />
                )} */}
              </li>
            );
          })}
        </ul>

        <div className="flex-2 flex justify-center">
          <motion.button
            onClick={() => setIsDark(!isDark)}
            className={`
        relative inline-flex h-7 w-14 items-center rounded-full
        transition-colors duration-300
        ${isDark ? "bg-gray-700 text-gray-400" : "bg-gray-300 text-amber-400"}
      `}
            whileTap={{ scale: 0.9 }}
          >
            <motion.span
              layout
              transition={{ type: "spring", stiffness: 600, damping: 30 }}
              className={`
          absolute left-0 flex h-6 w-6 items-center justify-center
          rounded-full bg-white shadow-md
          ${isDark ? "translate-x-7" : "translate-x-1"}
        `}
            >
              {isDark ? <Moon size={16} /> : <Sun size={16} />}
            </motion.span>
          </motion.button>
        </div>
      </div>
    </nav>
  );
}

export default Navigation;
