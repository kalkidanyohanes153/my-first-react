
import"./App.css";
import NavBar from "./components/NavBar";
import { Routes,Route, BrowserRouter, Outlet } from "react-router-dom";
import Home from "./pages/home";
import Favorite from "./pages/favorites";
import { useState } from "react";
import { Styleprovider} from "./contexts/HairstylesContext"
function FavoriteOne(){
  return(
    <>
     <NavBar/>
    <Outlet/>
    </>
  );
}
function HomeOne(){
   return(
    <>
     <NavBar/>
    <Outlet/>
    </>
  );
}

function App(){
   const [favorites,setFavorites]= useState([]);
   const toggleFavorite = (id) => {
    setFavorites(prev =>
      prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id]
    );
  };
  return(
 <Styleprovider>
  <main>  
    <Routes>
      <Route element={< HomeOne/>}>
      <Route path="/"  element={<Home favorites={favorites} toggleFavorite={toggleFavorite } />}/>
      </Route>
      <Route element={< FavoriteOne/>}>
      <Route path="/fav"  element={<Favorite favorites={favorites} toggleFavorite={toggleFavorite } />}/>
      </Route>
    </Routes>
  
</main> 
</Styleprovider>

  );

}

export default App;