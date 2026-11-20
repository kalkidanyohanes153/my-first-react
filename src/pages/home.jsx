
import ImageCard from "../components/HairCard"
import { useState } from "react";
function Home(){
  const [searchQuery, setSearchQuery] = useState("");
  const hairs=[
    {id:1, name:"box braid"},
    {id:2, name:"twist"},
    {id:3, name:"boho"},

  ];
  const handleSearch = ()=>{
    e,preventDefault()
    alert(searchQuery)
    setSearchQuery("")

  }

   return (
   
    <div className="home">
      <form onSubmit={handleSearch}className="search-form">
        <input type="text" placeholder="Search your style..." className="search-input"
        value={searchQuery}
        onChange={(e)=> setSearchQuery(e.target.value)}/>
        <button type="submit" className="search_button">
         Search
        </button>
       </form>

       <div className="hairs-grid">
        {hairs.map(Hair => Hair.name.toLowerCase().startsWith(searchQuery)&& (<ImageCard Hair={Hair} key={Hair.id} />))}
       </div>
    </div>

   ) } 
export default Home;