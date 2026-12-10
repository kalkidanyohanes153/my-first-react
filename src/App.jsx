
import"./App.css";
import NavBar from "./components/NavBar";
import { Routes,Route, BrowserRouter, Outlet } from "react-router-dom";
import Home from "./pages/home";
import Favorite from "./pages/favorites";
import { useState } from "react";

function FavoriteOne(){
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
 
  <main>  
    <Routes>

      <Route path="/"  element={<Home favorites={favorites} toggleFavorite={toggleFavorite } />}/>
      <Route element={< FavoriteOne/>}>
      <Route path="/fav"  element={<Favorite favorites={favorites} toggleFavorite={toggleFavorite } />}/>
      </Route>
    </Routes>
  
</main> 


  );

}

export default App;