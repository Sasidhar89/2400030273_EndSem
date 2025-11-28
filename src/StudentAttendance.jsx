import React, { useReducer, useState } from "react";

const reducer = (state, action) => {
  switch (action.type) {
    case "add":
      return [...state, { id: Date.now(), name: action.name, present: false }];
    case "toggle":
      return state.map(s =>
        s.id === action.id ? { ...s, present: !s.present } : s
      );
    default:
      return state;
  }
};

export default function StudentAttendance() {
  const [students, dispatch] = useReducer(reducer, []);
  const [name, setName] = useState("");

  return (
    <div style={{ padding: 20 }}>
      <h2>Attendance</h2>

      <input
        value={name}
        onChange={e => setName(e.target.value)}
        placeholder="Enter name"
      />
      <button
        onClick={() => {
          if (!name.trim()) return;
          dispatch({ type: "add", name });
          setName("");
        }}
      >
        Add
      </button>

      <ul>
        {students.map(s => (
          <li key={s.id}>
            {s.name} 
            <input
              type="checkbox"
              checked={s.present}
              onChange={() => dispatch({ type: "toggle", id: s.id })}
            />
          </li>
        ))}
      </ul>
    </div>
  );
}
