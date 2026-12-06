import { useState, useEffect } from 'react'
import { getProductById, getProducts } from "../services/ProductApi"
import { useParams, Link } from 'react-router-dom'
import type { Product, images } from '../types/Product.type'
import { useAppDispatch } from '../hooks/reduxHooks'
import { addToCart } from '../features/cart/cartSlice'
import { AddToWishList } from '../features/wishList/wishList'
import {
  ShoppingCart,
  Heart,
  ArrowLeft,
  Package
} from 'lucide-react'

function ProductDetailPage() {
  const { id } = useParams()
  // console.log("ProductDetailPage component rendered with ID:", id);
  const params = useParams();
// console.log("PARAMS:", params);
// console.log("ID:", params.id);
  const dispatch = useAppDispatch()

  const [product, setProduct] = useState<Product | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)
  const [selectedImage, setSelectedImage] = useState<string>('')
  const [products, setProducts] = useState<Product[]>([])

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const data = await getProducts()
        setProducts(data.products)
      } catch (error) {
        console.error("Failed to fetch products", error)
      }
    }

    fetchProducts()
  }, [])

  const matchProducts = products.filter(
    (item) => item.id !== product?.id && item.category === product?.category
  )

  useEffect(() => {
    // console.log("useEffect running, ID:", id);
    const fetchProduct = async () => {
      try {
        setLoading(true)
        setError(false)
        // console.log("Fetching product with ID:", id)
        const data = await getProductById(Number(id))
        // console.log("Product detail:", data)
        setProduct(data)
        setSelectedImage(data?.images?.[0] || data?.thumbnail || '')
      } catch (error) {
        // console.error("Product detail fetch failed", error)
        setError(true)
      } finally {
        setLoading(false)
      }
    }

    if (id) {
      fetchProduct()
    }
  }, [id])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="w-10 h-10 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-gray-500 mt-4">Loading product...</p>
        </div>
      </div>
    )
  }

  if (error || !product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50">
        <Package size={55} className="text-gray-300 mb-4" />
        <h2 className="text-2xl font-bold text-gray-800">
          Product Not Found
        </h2>
        <Link
          to="/"
          className="mt-5 text-indigo-600 font-semibold hover:underline"
        >
          Back to Home
        </Link>
      </div>
    )
  }

  // console.log(product.images)
  const activeImage = selectedImage || product.images[0] || product.thumbnail

  return (
    <div className="min-h-screen bg-gray-50 px-5 py-10">
      <div className="max-w-7xl mx-auto">

        {/* Back Button */}
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-gray-600 hover:text-indigo-600 mb-8 transition"
        >
          <ArrowLeft size={19} />
          Back to Products
        </Link>

        {/* Product Details */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 bg-white rounded-3xl shadow-sm border border-gray-100 p-6 md:p-10">

          {/* Product Images Gallery */}
          <div className="flex flex-col gap-4">
            <div className="bg-gray-50 border border-gray-100 rounded-2xl flex items-center justify-center h-80 md:h-96 p-6 overflow-hidden">
              <img
                src={activeImage.replace(
                  'https://cdn.dummyjson.com',
                  '/images'
                )}
                alt={product.title}
                className="w-full h-full object-contain transition-transform duration-300 hover:scale-105"
              />
            </div>

            {product.images.length > 1 && (
              <div className="flex items-center gap-3 overflow-x-auto pb-1">
                {product.images.map((image: string, index: number) => {
                  const isSelected = activeImage === image
                  return (
                    <button
                      key={`${image}-${index}`}
                      type="button"
                      onClick={() => setSelectedImage(image)}
                      className={`w-20 h-20 shrink-0 rounded-xl bg-gray-50 p-2 border-2 transition ${
                        isSelected
                          ? 'border-indigo-600 ring-2 ring-indigo-100'
                          : 'border-gray-200 hover:border-gray-300 opacity-75 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={image.replace(
                          'https://cdn.dummyjson.com',
                          '/images'
                        )}
                        alt={`${product.title} view ${index + 1}`}
                        className="w-full h-full object-contain"
                      />
                    </button>
                  )
                })}
              </div>
            )}
          </div>

          {/* Product Information */}
          <div className="flex flex-col justify-center">
            <span className="text-indigo-600 font-semibold text-sm">
              PRODUCT DETAILS
            </span>

            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mt-3">
              {product.title}
            </h1>

            <p className="text-gray-500 leading-7 mt-5">
              {product.description}
            </p>

            <div className="mt-7">
              <span className="text-3xl font-bold text-indigo-700">
                ${product.price}
              </span>
            </div>

            {/* Stock */}
            <div className="mt-5">
              <span
                className={`inline-flex px-4 py-2 rounded-full text-sm font-semibold ${
                  product.stock > 0
                    ? 'bg-green-100 text-green-700'
                    : 'bg-red-100 text-red-700'
                }`}
              >
                {product.stock > 0
                  ? `${product.stock} Items Available`
                  : 'Out of Stock'}
              </span>
            </div>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mt-8">
              <button
                disabled={product.stock <= 0}
                onClick={() => dispatch(addToCart(product))}
                className="flex-1 flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 disabled:bg-gray-300 text-white py-4 rounded-xl font-semibold transition"
              >
                <ShoppingCart size={20} />
                Add To Cart
              </button>

              <button
                onClick={() => dispatch(AddToWishList(product))}
                className="flex items-center justify-center gap-2 border border-gray-200 hover:bg-red-50 hover:text-red-500 hover:border-red-200 px-6 py-4 rounded-xl font-semibold transition"
              >
                <Heart size={20} />
                Wishlist
              </button>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {matchProducts.length > 0 && (
          <div className="mt-12 bg-white rounded-3xl shadow-sm border border-gray-100 p-6 md:p-10">
            <h1 className="text-indigo-600 font-semibold text-sm mb-6">
              RELATED PRODUCTS
            </h1>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {matchProducts.map((item) => (
                <div

                  key={item.id}
                  className="flex flex-col justify-between bg-gray-50/60 border border-gray-200/80 rounded-2xl p-5 hover:shadow-sm transition"
                >
                  <Link
                    to={`/productDetailPage/${item.id}`}
                    className="flex flex-col gap-2"
                  >
                    <div>
                      <img
                        src={item.thumbnail.replace(
                          'https://cdn.dummyjson.com',
                          '/images'
                        )}
                        alt={item.title}
                        className="w-full h-40 object-contain bg-white rounded-lg border border-gray-200 p-2"
                      />
                      <h3 className="text-lg font-bold text-gray-900 mt-4 line-clamp-1">
                        {item.title}
                      </h3>
                      <p className="text-xl font-bold text-indigo-700 mt-2">
                        ${item.price.toFixed(2)}
                      </p>
                    </div>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  )
}

export default ProductDetailPage