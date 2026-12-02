

function ProductFilter({ filter, setFilter }) {
    return (
        <div className="product-filter">
            <h2>Filter Products</h2>
            <div className="product-filter-options" role="group" aria-label="Product categories">
                <Filteritems label="All" value="all" onClick={setFilter} isSelected={filter === "all"} />
                <Filteritems label="Beauty" value="beauty" onClick={setFilter} isSelected={filter === "beauty"} />
                <Filteritems label="Furniture" value="furniture" onClick={setFilter} isSelected={filter === "furniture"} />
                <Filteritems label="Groceries" value="groceries" onClick={setFilter} isSelected={filter === "groceries"} />
            </div>
        </div>
    );
}

function Filteritems({ label, value, onClick, isSelected }) {
    return (
        <button
            type="button"
            onClick={() => onClick(value)}
            className={isSelected ? "selected" : ""}
            aria-pressed={isSelected}
        >
            {label}
        </button>
    );
}

export default ProductFilter;
