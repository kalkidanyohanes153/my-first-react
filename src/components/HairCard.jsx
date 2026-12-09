
function ImageCard({index}){
const title=[
   
    {id:2, name:"twist"},
    {id:3, name:"boho"},
    {id:4, name:"box braid"},
    {id:5, name:"twist"},
    {id:6, name:"boho"},
    {id:7, name:"box braid"},
    {id:8, name:"twist"},
    {id:9, name:"box braid"},
    {id:10, name:"twist"},
    {id:11, name:"boho"},
    {id:12, name:"box braid"},
    {id:13, name:"twist"},
    {id:15, name:"boho"},
    {id:16, name:"box braid"},
    {id:17, name:"twist"},

  ];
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