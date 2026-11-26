
function ImageCard({Hair}){
    function onFavoriteClick(){
        alert("clicked")
    }
     const images = [...new Set(
        Object.keys(
    import.meta.glob('/public/images/*.{jpg,jpeg,png,webp}')
  ).map(path => path.replace('/public', ''))
)];
   return (<div className="Hair-card">
    <div className="hair-image"> 
      <img src={images} alt={Hair.name}/>
    </div>
        <div className="hair-overlay">
            <button className="favorite-btn" onClick={onFavoriteClick}>
                
                🤍
            </button>
        </div>
    

    <div className="hair-info">
        <h2>{Hair.name}</h2>
    </div>
   </div>
   )
}

export default ImageCard