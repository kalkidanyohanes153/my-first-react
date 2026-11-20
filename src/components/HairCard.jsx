
function ImageCard({Hair}){
    function onFavoriteClick(){
        alert("clicked")
    }
   return<div className="Hair-card">
    <div className="hair-image"> 
        <img src={Hair.url} alt={Hair.image}/>
        <div className="hair-overlay">
            <button className="favorite-btn" onClick={onFavoriteClick}>
                
                🤍
            </button>
        </div>
    </div>
    <div className="hair-info">
        <h2>{Hair.name}</h2>
    </div>
   </div>
}

export default ImageCard