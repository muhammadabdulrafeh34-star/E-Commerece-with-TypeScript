
import { useState, useEffect } from 'react'
import { getProducts } from "../services/ProductApi"
import type { Product } from '../types/Product.type'
import { useAppDispatch } from '../hooks/reduxHooks'
import { addToCart } from '../features/cart/cartSlice'
import { AddToWishList } from '../features/wishList/wishList'
import { ShoppingCart, Heart, Package } from 'lucide-react'
import { Link } from 'react-router-dom'
import { store } from '../app/Store'

function Home() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)

  const dispatch = useAppDispatch()

  

  useEffect(() => {
    async function fetchProducts() {
      try {
        const data = await getProducts()
        setProducts(data.products)
      } catch (error) {
        // console.log("Products fetch failed", error)
        setError(true)
      } finally {
        setLoading(false)
      }
    }

    fetchProducts()
  }, [])

  return (
    <div className="min-h-screen bg-gray-50">

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-indigo-700 to-purple-700 text-white px-6 py-16">
        <div className="max-w-7xl mx-auto">
          <p className="text-indigo-200 font-medium mb-3">
            WELCOME TO OUR STORE
          </p>

          <h1 className="text-4xl md:text-5xl font-bold max-w-2xl leading-tight">
            Discover Products You'll Love
          </h1>

          <p className="text-indigo-100 mt-4 max-w-xl">
            Find quality products at amazing prices. Shop your favorites
            and enjoy a great shopping experience.
          </p>

          <a
            href="#products"
            className="inline-block mt-7 bg-white text-indigo-700 px-7 py-3 rounded-xl font-semibold hover:bg-indigo-50 transition"
          >
            Shop Now
          </a>
          <Link to="/cart"> 
                  go to cart
                  </Link>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="max-w-7xl mx-auto px-5 py-12">

        <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-3 mb-8">
          <div>
            <p className="text-indigo-600 font-semibold text-sm">
              OUR COLLECTION
            </p>

            <h2 className="text-3xl font-bold text-gray-900 mt-1">
              All Products
            </h2>

            <p className="text-gray-500 mt-2">
              Explore our latest collection
            </p>
          </div>

          <div className="flex items-center gap-2 text-gray-500">
            <Package size={19} />
            <span>{products.length} Products</span>
          </div>
        </div>

        {/* Loading */}
        {loading && (
          <div className="text-center py-20">
            <div className="w-10 h-10 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin mx-auto" />
            <p className="text-gray-500 mt-4">Loading products...</p>
          </div>
        )}

        {/* Error */}
        {!loading && error && (
          <div className="text-center py-20">
            <p className="text-red-500 text-lg font-semibold">
              Failed to load products.
            </p>
            <p className="text-gray-500 mt-2">
              Please try again later.
            </p>
          </div>
        )}

        {/* Empty */}
        {!loading && !error && products.length === 0 && (
          <div className="text-center py-20 text-gray-500">
            No products found.
          </div>
        )}

        {/* Product Grid */}
        {!loading && !error && products.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">

            {products.map((item) => (
                // console.log("Product Item:", item.thumbnail),
              <div
                key={item.id}
                className="group bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition duration-300"
              >
                {/* Product Image */}
                <div className="relative bg-gray-50 h-60 flex items-center justify-center p-6">

                  <Link
                    to={`/ProductDetailPage/${item.id}`}
                    className="h-full w-full"
                  >
                    <img
src={item.thumbnail.replace(
  'https://cdn.dummyjson.com',
  '/images'
)}    
                      className="h-full w-full object-contain group-hover:scale-110 transition duration-500"
                    />
                  </Link>

                  <button
                    onClick={() => dispatch(AddToWishList(item))}
                    className="absolute top-4 right-4 bg-white p-3 rounded-full shadow-sm hover:bg-red-50 hover:text-red-500 transition"
                    title="Add to Wishlist"
                  >
                    <Heart size={19} />
                  </button>

                  <span className="absolute top-4 left-4 bg-indigo-600 text-white text-xs px-3 py-1 rounded-full">
                    Product
                  </span>

                </div>

                {/* Product Details */}
                <div className="p-5">

                  <h3 className="font-semibold text-gray-800 text-lg line-clamp-1">
                    <Link to={`/ProductDetailPage/${item.id}`}>
                      {item.title}
                    </Link>
                  </h3>

                  <p className="text-gray-500 text-sm mt-2 line-clamp-2 min-h-10">
                    {item.description}
                  </p>

                  <div className="flex justify-between items-center mt-5">
                    <span className="text-2xl font-bold text-indigo-700">
                      ${item.price}
                    </span>

                    <span className={`text-xs font-medium px-3 py-1 rounded-full ${
                      item.stock > 0
                        ? 'bg-green-100 text-green-700'
                        : 'bg-red-100 text-red-700'
                    }`}>
                      {item.stock > 0 ? 'In Stock' : 'Out of Stock'}
                    </span>
                  </div>

                  {/* Add To Cart */}
                  <button
                    disabled={item.stock <= 0}
                   onClick={() => {
                  dispatch(addToCart(item));
                  console.log("after dispatch, Redux State:", store.getState());
                  }}
                    className="w-full mt-5 flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 disabled:bg-gray-300 disabled:cursor-not-allowed text-white py-3 rounded-xl font-semibold transition"
                  >
                    <ShoppingCart size={19} />
                    Add To Cart
                  </button>
                </div>
              </div>
            ))}

          </div>
        )}

      </section>
    </div>
  )
}

export default Home
