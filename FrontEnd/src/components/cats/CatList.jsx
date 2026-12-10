import CatCard from "./CatCard";

function CatList({ cats }) {
    return(
        <div className="cat-list">
            {cats.map(cat => (
                <CatCard key={cat.id} cat={cat} />
            ))}
        </div>
    )
}

export default CatList