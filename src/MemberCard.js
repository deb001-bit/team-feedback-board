import React from "react";

export default function MemberCard({ id, name, count, onIncrement }) {
  return (
    <div className="member-card">
      <h3 className="member-name">{name}</h3>
      <p className="member-count">Feedback: {count}</p>
      <button className="increment-btn" onClick={() => onIncrement(id)}>
        + Add Feedback
      </button>
    </div>
  );
}
