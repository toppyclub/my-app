import "./Header.css";
import { BsSunFill } from "react-icons/bs";
import { BsFillMoonStarsFill } from "react-icons/bs";

const Header = ({title,theme,setTheme}) => {
//const {title}=props
function toggleTheme(){
    if(theme==="light"){
      setTheme("dark")
    }else{
      setTheme("light")
    }
}
  return (
    <nav>
      <h1>{title}</h1>
      <span onClick={toggleTheme}>
        {theme==="light" ? <BsSunFill size={25} /> :<BsFillMoonStarsFill size={25}/>}
      </span>
      {/* <button onClick={toggleTheme}>สลับโหมด : {theme}</button> */}
    </nav>
  );
};
export default Header;
