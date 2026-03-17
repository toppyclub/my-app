import { useState, useEffect } from "react";

import Header from "./components/header";
import PersonList from "./components/PersonList";
import AddForm from "./components/AddForm";

import("./App.css");

function App() {
  // const name = "toppyclub";
  // const address = "เลย";
  // const [age, setAge] = useState(30);
  const [data, setData] = useState([
    { id: 1, name: "ท็อป", gender: "ชาย" },
    { id: 2, name: "แพต", gender: "หญิง" },
    { id: 3, name: "บอล", gender: "ชาย" },
    { id: 4, name: "พลอย", gender: "หญิง" },
  ]);

  const [theme, setTheme] = useState(localStorage.getItem("mode") || "light")
  function deleteUser(id) {
    const result = data.filter((user) => user.id !== id);
    setData(result);
  }

  useEffect(() => {
    localStorage.setItem("mode", theme);
  }, [theme]);
  //console.table(data)
  // const status = "1";

  // const [show, setShow] = useState(true);

  // function add() {
  //   setAge(age + 1);
  // }
  // function subtract() {
  //   setAge(age - 1);
  // }
  // function reset() {
  //   setAge(30);
  // }
  return (
    <div className={theme}>
      <div className="App">
        <Header title="App:ข้อมูลประชากร" theme={theme} setTheme={setTheme} />
        <main>
          <AddForm data={data} setData={setData} />
          <PersonList data={data} deleteUser={deleteUser} />

          {/* 
       <p>ชื่อ : {name}</p>
      <h3>อายุ : {age} ปี</h3>
      <p>ที่อยู่ :{address} </p>
      <p>status :{status} </p>
      <button onClick={() => setAge(age + 1)}>เพิ่ม</button>
      <button onClick={() => setAge(age - 1)}>ลด</button>
      <button onClick={() => setAge(30)}>เคลียร์</button> 
      <p>-----setState arley---------------</p>
      <button onClick={() => setShow(!show)}>{show ? "ซ่อน" : "แสดง"}</button>
      <h3>จำนวนประชากร: {data.length} คน</h3>
      <ul>
        {show &&
          data.map((item) => (
            <li key={item.id}>
              {item.id}|{item.name}| {item.gender}
            </li>
          ))}
      </ul> */}
        </main>
      </div>
    </div>
  );
}

export default App;
