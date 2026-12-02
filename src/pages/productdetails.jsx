import { useContext, useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Cartcontext } from './cart-context'

function ProductDetails() {
  const { productId } = useParams()
  const [product, setProduct] = useState(null)
  const [error, setError] = useState('')
  const [addedToCartProductId, setAddedToCartProductId] = useState(null)

  const { addtocart, removefromcart,isincart } = useContext(Cartcontext)

  useEffect(() => {
    const controller = new AbortController()

    async function getProduct() {
      try {
        const response = await fetch(`https://dummyjson.com/products/${productId}`, {
          signal: controller.signal,
        })
        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`)
        }
        setProduct(await response.json())
      } catch (fetchError) {
        if (fetchError.name !== 'AbortError') {
          setError(fetchError.message)
        }
      }
    }

    void getProduct()
    return () => controller.abort()
  }, [productId])

  const incart = product ? isincart(product.id) : false

  if (error) {
    return (
      <main className="product-detail-page">
        <p className="catalog-status catalog-error" role="alert">
          Could not load this product: {error}
        </p>
        <Link className="product-detail-back" to="/productlist">← Back to the collection</Link>
      </main>
    )
  }

  if (!product) {
    return <main className="product-detail-page"><p className="catalog-status">Loading product...</p></main>
  }

  return (
    <main className="product-detail-page">
      <Link className="product-detail-back" to="/productlist">← Back to the collection</Link>
      <section className="product-detail">
        <div className="product-detail-image">
          <img src={product.thumbnail} alt={product.title} />
        </div>
        <div className="product-detail-copy">
          <p className="catalog-card-category">{product.category}</p>
          <h1>{product.title}</h1>
          <p className="product-detail-description">{product.description}</p>
          <p className="product-detail-price">${Number(product.price).toFixed(2)}</p>
          {product.rating != null && (
            <p className="product-detail-rating">★ {product.rating} / 5</p>
          )}
          {!incart && (
            <button
              className="catalog-add-button product-detail-add"
              type="button"
              onClick={() => {
                addtocart(product)
                setAddedToCartProductId(product.id)
              }}
            >
              Add to cart
            </button>
          )}
          {incart && (
            <button
              className="catalog-add-button product-detail-add catalog-remove-button"
              type="button"
              onClick={() => {
                removefromcart(product.id)
                setAddedToCartProductId(null)
              }}
            >
              Remove from cart
            </button>
          )}
          {addedToCartProductId === product.id && (
            <p className="product-detail-confirmation" role="status">
              Added to your cart. <Link to="/cart">View cart</Link>
            </p>
          )}
        </div>
      </section>
    </main>
  )
}

export default ProductDetails
