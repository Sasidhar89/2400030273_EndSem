import React, { useState } from 'react';

const Arr = () => {
  const [emp, setEmp] = useState([
    { eid: 5202, ename: "Hitesh", esal: 41000 },
    { eid: 5201, ename: "Moon", esal: 1000000000 },
    { eid: 5203, ename: "Aditya", esal: 51000 },
    { eid: 5211, ename: "Harsha", esal: 52000 },
    { eid: 5212, ename: "Chimtu", esal: 10000 }
  ]);

  const addEmployee = () => {
    setEmp([...emp, { eid: 9999, ename: "New Emp", esal: 45000 }]);
  };

  const deleteEmployee = () => {
    setEmp(emp.slice(0, -1)); 
  };

  return (
    <div>
      <button onClick={addEmployee}>Add Employee</button>
      <button onClick={deleteEmployee}>Delete Employee</button>

      <table border={1} cellPadding={10} cellSpacing={10}>
        <thead>
          <tr>
            <th>eid</th>
            <th>ename</th>
            <th>esal</th>
          </tr>
        </thead>
        <tbody>
          {emp.map((e, i) => (
            <tr key={i}>
              <td>{e.eid}</td>
              <td>{e.ename}</td>
              <td>{e.esal}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Arr;
