import Body from "@/components/home/body";
import React from "react";

export default function Home() {
  return (
    <div className="grid grid-cols-12 gap-4 p-4">
      {/* Welcome spans all 12 columns */}
      <h1 className="col-span-12 text-4xl text-center font-bold mb-4">Welcome</h1>

      {/* Center column */}
      <div className="col-span-12 md:col-span-12 p-4">
        <Body />
      </div>
    </div>
  );
}
