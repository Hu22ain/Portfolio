import React from "react";
import {Link} from "react-router-dom"
import { useState } from "react";


function Navbar(){
    const  [active, setActive] = useState("home");
    return(<>
 <nav className="Navbar">
 <ul>
    <li onClick={()=> {setActive("home");}} className={active === "home" ? "active" : " "}><Link to="./"  >Home</Link></li>
    <li onClick={()=> {setActive("project");}} className={active === "project" ? "active" : " "}><Link to="./projects" >Projects</Link></li>
    <li onClick={()=> {setActive("blogs");}} className={active === "blogs" ? "active" : " "}><Link to="./blogs">Blogs</Link></li>
    <li onClick={()=> {setActive("contact");}} className={active === "contact"? "active" : " "}><Link to="./contact">Contact Me</Link></li>
    <li onClick={()=> {setActive("experience");}} className={active === "experience" ? "active" : " "}><Link to="">Experience</Link></li>    
    </ul>
    </nav> 

    </>
    );
}

export default Navbar;