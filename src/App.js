import React, { useState } from "react";
import MemberCard from "./MemberCard";
import "./index.css";

function App() {

  const initialMembers = [
    { id: 1, name: "Akash", count: 0 },
    { id: 2, name: "Rohan",   count: 0 },
    { id: 3, name: "Sourav",  count: 0 },
    { id: 4, name: "Priya",  count: 0 }
  ];

  const [members, setMembers] = useState(initialMembers);

  const handleIncrement = (id) => {
    setMembers(prev =>
      prev.map(m => (m.id === id ? { ...m, count: m.count + 1 } : m))
    );
  };

  const resetAll = () => {
    setMembers(prev => prev.map(m => ({ ...m, count: 0 })));
  };

  return (
    <div className="app-container">
      <header>
        <h1>Team Feedback Board</h1>
        <p>Click + Add Feedback for each member. Reset All sets all counts to zero.</p>
      </header>

      <div className="controls">
        <button className="reset-btn" onClick={resetAll}>Reset All</button>
      </div>

      <div className="members-grid">
        {members.map(member => (
          <MemberCard
            key={member.id}
            id={member.id}
            name={member.name}
            count={member.count}
            onIncrement={handleIncrement}
          />
        ))}
      </div>
    </div>
  );
}

export default App;
