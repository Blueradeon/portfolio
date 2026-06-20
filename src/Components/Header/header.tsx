import React  from "react";
import '../Header/header.css'
const Header = () => { 

    const menuItems = ["Home", "Skills", "About", "Contact"];

    return (
      <header className="header">
        <div className="logo">
          <h2>VJ</h2>
        </div>
  
        <nav>
          <ul className="nav-menu">
            {menuItems.map((item) => (
              <li key={item}>
                <a href={`#${item.toLowerCase()}`}>{item}</a>
              </li>
            ))}
          </ul>
        </nav>
      </header>
    );
}
export default Header;