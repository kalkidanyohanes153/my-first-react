
import NavBar from "../components/NavBar";
import { images } from "./home";
function Favorite({ favorites, toggleFavorite}){
  
     const favoriteImages =images.filter((image) => favorites.includes(image.id));
  
     return (
        <div className="favorites-empty">
          {favoriteImages.map((image)=>(
            <div key={image.id}>
                <img src={image.src} alt={image.name}/>
                 </div>
          ))}
           
         
         </div>
    );
}
export default Favorite;