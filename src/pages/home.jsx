
import ImageCard from "../components/HairCard"
import { useState } from "react";
function Home(){
 
  const [searchQuery, setSearchQuery] = useState("");
  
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
  const handleSearch = ()=>{
    e,preventDefault()
    alert(searchQuery)
    setSearchQuery("")

  }

   return (
   
    <div className="home">
      <form onSubmit={handleSearch}className="search-form">
        <input type="text" placeholder=" 🔍︎ Search your style..." className="search-input"
        value={searchQuery}
        onChange={(e)=> setSearchQuery(e.target.value)}/>
        <button type="submit" className="search_button">
         Search
        </button>
       </form>

       <div className="gallery">
        {hairs.map(Hair => Hair.name.toLowerCase().startsWith(searchQuery)&& (<ImageCard Hair={Hair} key={Hair.id} />))}
       
    </div>
    
    </div>

   ) } 
export default Home;