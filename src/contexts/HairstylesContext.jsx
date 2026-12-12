import { createContext, useState, useContext, useEffect } from "react";
const HairstylesContext= createContext()
export const useHairstylesContext=() => useContext(HairstylesContext)
export const Styleprovider=({children}) => {
    const [favorites,setFavorites] = useState([])
    useEffect(()=>{
        const storedFavs = localStorage.getItem("favorites")

        if (storedFavs) setFavorites(JSON.parse(storedFavs))
    },[])
useEffect(()=>{
    localStorage.setItem('favorites',JSON.stringify(favorites))

},[favorites]) 
const addFav=(index)=>{
    setFavorites(prev=>[...prev,styles])
}
const removeFav=(indexId)=>{
    setFavorites(prev=> prev.filter(index => index.id !== indexId))
}
const isFav=(indexId)=>{
return favorites.some(index => index.Id=== indexId)
}
const value={
    favorites ,
    addFav,
    removeFav,
    isFav
}
return <HairstylesContext.Provider value={value}>
    {children}
</HairstylesContext.Provider>
}