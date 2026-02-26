import React, { useState } from "react";
import Counter from "./Counter";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import LoginPage from "./pages/LoginPage";
import SignupPage from "./pages/SignupPage";
import HomePage from "./pages/HomePage";


const App = () => {
  return (
    //     <div className="bg-blue-500 w-full flex flex-col justify-center items-center">

    //       <Counter />
    //     </div>

    //  );

    <BrowserRouter>
     
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/" element={<HomePage />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
