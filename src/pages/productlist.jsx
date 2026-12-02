import React from "react";
import { Link } from "react-router-dom";
import Card from "./card";
import ProductFilter from "./productfilter";
import { useContext } from "react";
import { Cartcontext } from "./cart-context";

function ProductList() {
    const [products, setProducts] = React.useState([]);
    const [isLoading, setIsLoading] = React.useState(true);
    const [error, setError] = React.useState("");
    const [filter, setFilter] = React.useState("all");

    React.useEffect(() => {
        async function getProductList() {
            try {
                const response = await fetch('https://dummyjson.com/products');
                if (!response.ok) {
                    throw new Error(`Request failed with status ${response.status}`);
                }
                const data = await response.json();
                setProducts(data.products);
            } catch (fetchError) {
                setError(fetchError.message);
            } finally {
                setIsLoading(false);
            }
        }

        void getProductList();
    }, []);

    const filteredProducts = filter === "all"
        ? products
        : products.filter((product) => product.category?.toLowerCase() === filter);

    const { cartsize } = useContext(Cartcontext)
    return (
        <main className="catalog-page">
            <header className="catalog-heading">
                <p className="catalog-eyebrow">The GROCYs collection</p>
                <h1>Objects for everyday living</h1>
                <p className="catalog-description">Thoughtful finds, made to bring a little more joy to your space.</p>
                <nav className="catalog-quick-links" aria-label="Store pages">
                    <Link className="catalog-cart-link" to="/cart">
                       
                        Cart <span>{cartsize}</span>
                    </Link>
                    <Link className="catalog-cart-link" to="/">
                        Home
                    </Link>
                    <Link className="catalog-cart-link" to="/contact">
                        Contact Us
                    </Link>
                    <Link className="catalog-cart-link" to="/help">
                        Help
                    </Link>
                </nav>
            </header>

            <ProductFilter setFilter={setFilter} filter={filter} />
            {isLoading && <p className="catalog-status">Loading products...</p>}
            {error && <p className="catalog-status catalog-error" role="alert">Could not load products: {error}</p>}
            {!isLoading && !error && filteredProducts.length > 0 && (
                <div className="catalog-grid">
                    {filteredProducts.map((product) => (
                        <Card key={product.id} product={product} />
                    ))}
                </div>
            )}
            {!isLoading && !error && filteredProducts.length === 0 && (
                <p className="catalog-status">
                    {filter === "all" ? "No products are available right now." : "No products found in this category."}
                </p>
            )}
        </main>
    );
}

export default ProductList;