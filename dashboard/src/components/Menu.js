import React ,{useState}from "react";
import { Link } from "react-router-dom";
const Menu = () => {
  const [selectedMenu,setSelectedMenu]=useState(0);
  const [isProfileDropdownOpen,setisProfileDropdownOpen]=useState(false);

  const HandleMenuClick=(index)=>{
    setSelectedMenu(index);
  }

  const HandleProfileClick=(index)=>{
    setisProfileDropdownOpen(!isProfileDropdownOpen);
  }
  
  const menuClass="menu";
  const ActiveMenuClass="menu selected";

  return (
    <div className="menu-container">
      <img src="logo.png" style={{ width: "40px" }} />
      <div className="menus">
        <ul>
          <li>
            <Link style={{textDecoration:"none"}} to="/" onClick={()=>HandleMenuClick(0)}>
            <p className={selectedMenu===0?ActiveMenuClass:menuClass}>Dashboard</p>
            </Link>
          </li>
          <li>
            <Link style={{textDecoration:"none"}} to="/orders" onClick={()=>HandleMenuClick(1)}>
            <p className={selectedMenu===1?ActiveMenuClass:menuClass}>Orders</p>
            </Link>
          </li>
          <li>
            <Link style={{textDecoration:"none"}} to="/holdings" onClick={()=>HandleMenuClick(2)}>
            <p className={selectedMenu===2?ActiveMenuClass:menuClass}>Holdings</p>
            </Link>
          </li>
          <li>
            <Link style={{textDecoration:"none"}} to="/positions" onClick={()=>HandleMenuClick(3)}>
            <p className={selectedMenu===3?ActiveMenuClass:menuClass}>Positions</p>
            </Link>
          </li>
          <li>
            <Link style={{textDecoration:"none"}} to="/funds" onClick={()=>HandleMenuClick(4)}>
            <p className={selectedMenu===4?ActiveMenuClass:menuClass}>Funds</p>
            </Link>
          </li>
          <li>
            <Link style={{textDecoration:"none"}} to="/apps" onClick={()=>HandleMenuClick(5)}>
            <p className={selectedMenu===5?ActiveMenuClass:menuClass}>apps</p>
            </Link>
          </li>
        </ul>
        <hr />
        <div className="profile" onClick={HandleProfileClick} >
          <div className="avatar">ZU</div>
          <p className="username">USERID</p>
        </div>
        {isProfileDropdownOpen}
      </div>
    </div>
  );
};

export default Menu;