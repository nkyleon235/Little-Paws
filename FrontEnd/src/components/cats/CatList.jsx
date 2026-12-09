import CatCard from "./CatCard";

const cats = [
   
]

function CatList() {
    return(
        <div className="cat-list">
            {cats.map(cat => (
                <CatCard key={cat.id} cat={cat} />
            ))}
        </div>
    )
}

export default CatList