import React from "react";
import Chatbot from "../components/Chatbot";

const AppLayout = ({ children }) => {
  return (
    <div className="relative min-h-screen">
      <main className="w-[90%] m-auto overflow-hidden">{children}</main>
      <Chatbot />
    </div>
  );
};

export default AppLayout;
