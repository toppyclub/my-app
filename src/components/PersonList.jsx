import { useState } from "react";
import "./PersonList.css";
import "./User";
import User from "./User";
import { FaRegEye } from "react-icons/fa"; //เปิดตา
import { FaEyeSlash } from "react-icons/fa"; //ปิดตา

function PersonList({ data, deleteUser }) {
  //const { data } = props;
  const [show, setShow] = useState(true);
  const myStype = { color: "red", fontSize: "20px" };

  return (
    <div className="container">
      <div className="header">
        <h2 style={myStype}>จำนวนประชากร: {data.length} คน</h2>
        <span onClick={() => setShow(!show)}>
          {show ? <FaEyeSlash size={25} />:<FaRegEye size={25}/>}
        </span>
      </div>
      <ul>
        {show &&
          data.map((item) => (
            <User key={item.id} item={item} deleteUser={deleteUser} />
          ))}
      </ul>
    </div>
  );
}
export default PersonList;
