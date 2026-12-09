
import ImageCard from "../components/HairCard"
import { useState } from "react";

function Home(){
   const [favorites,setFavorites]= useState([]);
   const [searchQuery, setSearchQuery] = useState("");
  const handleSearch = async(e)=>{
    e,preventDefault();
    if (!searchQuery.trim())return
    if (loading) return

    setLoading(true)
    try{
       const searchResults = await searchMovies(searchQuery)
       setMovies(searchResults)
       SetError(null)
    }catch(err){
      console.log(err)
      SetError("Failes to search")
    }finally{
      setLoading(false)
    }
    

  };
  const toggleFavorite = (id) => {
    setFavorites(prev =>
      prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id]
    );
  };
 /*const items=hairs.map((hair,index )=> ({...hair,
    image: images[index],
  }));*/
    const images= [...new Set(
        Object.keys(
    import.meta.glob("/public/images/*.{jpg,jpeg,png,webp}")
  ).map(path => path.replace("/public", ""))
)];
  
   return (
   
    <div className="home">
      <form onSubmit={handleSearch} className="search-form">
        <input type="text" placeholder=" 🔍︎ Search your style..." className="search-input"
        value={searchQuery} 
        onChange={(e)=> setSearchQuery(e.target.value)}/>
        <button type="submit" className="search_button">
         Search
        </button>
       </form>
      <div className="gallery">
          {images.map((image, index) => (
         <div key={image} className="photo-card">
    
        <img
          src={image}
          alt={image.name}
          onError={(e) => { e.target.parentElement.style.display = "none"; }}
             
        />
      
        <button className="favorite-btn" onClick={()=>toggleFavorite(index)}>
                
                {favorites.includes(index)?"❤️":"🤍"}
            </button>
           
            <ImageCard index={index} />
      </div>
      ))}
  
     </div>
     </div>


   );
  }
  
export default Home;
