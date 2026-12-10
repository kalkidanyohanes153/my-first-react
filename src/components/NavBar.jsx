import { NavLink } from "react-router-dom";
function NavBar(){
    return(
     <div className="navbar-links">
            <nav>
           
                <NavLink to="/" end className="nav-link"> Home</NavLink>
                <NavLink to="/fav" className="nav-link"> Favorite</NavLink>
            
            </nav>
       </div>
    );
}
export default NavBar;