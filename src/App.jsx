
import"./App.css";
//import NavBar from "./components/NavBar";
import { Routes,Route } from "react-router-dom";
import Home from "./pages/home";
import Favorite from "./pages/favorites";

function App(){
  return(
  <div>
  
   <main className="main-content">
   
    <Routes>
      <Route path="/"  element={<Home/>}/>
      <Route path="/fav"  element={<Favorite/>}/>
    </Routes>
   </main>
  </div>

  );
}
export default App;