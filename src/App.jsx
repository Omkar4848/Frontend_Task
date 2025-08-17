import React from "react";
import Navbar from "./components/Navbar";
import SignUp from "./components/Signup";
import UserCard from "./components/UserCard";

function App() {
  return (
    <div>
      <Navbar />
      <SignUp />
      <div className="mt-10">
        <UserCard name="Omkar Bodhe" email="omkar@example.com" />
      </div>
    </div>
  );
}

export default App;
