import {useHairstylesContext} from "../contexts/HairstylesContext"
function ImageCard({index}){

const title=[
   
    {id:1, name:"French curl Braid"},
    {id:2, name:"Mini Twist"},
    {id:3, name:"Tyla braid"},
    {id:4, name:"Boho french Braid"},
    {id:5, name:"Bora bora Braid"},
    {id:6, name:"Tems Braid"},
     {id:7, name:"box braid"},
    {id:8, name:"box braid"},
    {id:9, name:"Lemonade Braid"},
    {id:10, name:"Cornrow Braid"},
    {id:11, name:"Bantu braid"},
    {id:12, name:"Stitch Braid"},
    {id:13, name:"Boho locs Braid"},
    {id:14, name:"Butterfly Braid"},
    {id:15, name:"Sza Braid"},
    {id:16, name:"Pony tail Braid"},
    

  ];
    const {favorites}=useHairstylesContext();
       const {isFav,addFav,removeFav} = useHairstylesContext()
       const favorite = isFav(index.id)
const currentHair = title[index];
   return (
    <div>
    {currentHair && (
      
         <p className="image-name">{currentHair.name}</p>
        )
    }
       

    </div>
   );
}

export default ImageCard;