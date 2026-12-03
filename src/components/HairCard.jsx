
function ImageCard({Hair}){
   
    const images= [...new Set(
        Object.keys(
    import.meta.glob("/public/images/*.{jpg,jpeg,png,webp}")
  ).map(path => path.replace("/public", ""))
)];

    const hairs=[
    {id:1, name:"box braid"},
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
    {id:18, name:"boho"},

  ];
  
  
   


   return (
    <div>
        <p>hair styles</p>
    </div>
   )
}

export default ImageCard;