import React from "react";
import { Routes, Route } from "react-router-dom";
import Navigation from "@/components/nav/navbar";
import {ThemeProvider} from '@/components/themes/ThemeProvider'
import Home from "@/pages/Home";
import Tutorial from "@/pages/tutorial";
function App() {
  return (
    <>
      <ThemeProvider>
        <Navigation />
        <div className=" w-full">
          <Routes>
            <Route path="/pages/home" element={<Home />} />
            <Route path="/pages/tutorial" element={<Tutorial />} />
          </Routes>
        </div>
      </ThemeProvider>
    </>
  );
}

export default App;
