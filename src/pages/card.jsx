
import { Link } from "react-router-dom";
import { Cartcontext } from "./cart-context";
import { useContext } from "react";

function Card({ product }) {

    const {addtocart,removefromcart,isincart}=useContext(Cartcontext)

    const incart=isincart(product.id)
    return (
        <article className="catalog-card">
            <Link className="catalog-card-image" to={`/productdetails/${product.id}`}>
                <img src={product.thumbnail} alt={product.title} loading="lazy" />
                <span className="catalog-card-open" aria-hidden="true">↗</span>
            </Link>
            <div className="catalog-card-content">
                <p className="catalog-card-category">{product.category}</p>
                <h2>{product.title}</h2>
                <p className="catalog-card-description">{product.description}</p>
                <div className="catalog-card-footer">
                    <span>${Number(product.price).toFixed(2)}</span>
                    <Link to={`/productdetails/${product.id}`}>View details</Link>

                   
                        <button
                            className="catalog-add-button"
                            type="button"
                            onClick={() => addtocart(product)}
                        >
                            Add to cart
                        </button>
        
                    
                </div>
            </div>
        </article>
    )
}

export default Card;
