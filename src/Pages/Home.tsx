import { useState, useEffect } from 'react'
import { getProducts } from "../services/ProductApi"
import type { Product } from '../types/Product.type'
import { useAppDispatch } from '../hooks/reduxHooks'
import { addToCart } from '../features/cart/cartSlice'
import { AddToWishList } from '../features/wishList/wishList'
import { ShoppingCart, Heart, Package, Search, ChevronDown } from 'lucide-react'
import { Link } from 'react-router-dom'
// import { store } from '../app/Store'

function Home() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('all')
  const [sort, setSort] = useState('')
  const [currentPage, setCurrentPage] = useState(1)

  const dispatch = useAppDispatch()

  // const filteredProducts = products.filter((item) =>
  //   item.title.toLowerCase().includes(search.toLowerCase()) 
  // )
  const filteredProducts = products.filter((item) => {
    const matchesSearch = item.title.toLowerCase().includes(search.toLowerCase());

    const matchesCategory = category === "all" || ("category" in item && item.category === category);

    return matchesSearch && matchesCategory;
  });

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sort === "price-asc") return a.price - b.price;
    if (sort === "price-desc") return b.price - a.price;
    if (sort === "name-asc") return a.title.localeCompare(b.title);
    return 0;
  });

    const productsPerPage = 8;
    const indexofLastProduct = currentPage * productsPerPage;

    const indexofFirstProduct = indexofLastProduct - productsPerPage;
    const paginatedProducts = sortedProducts.slice(indexofFirstProduct, indexofLastProduct);

    const totalPages = Math.ceil(sortedProducts.length / productsPerPage);
  useEffect(() => {
    async function fetchProducts() {
      try {
        const data = await getProducts()
        setProducts(data.products)
        console.log("Thumbnail URL:", data.products[0].thumbnail);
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

      {/* Search, Category & Sorting Filter */}
      <section className="max-w-7xl mx-auto px-5 pt-8">
        <div className="flex flex-col md:flex-row gap-3 bg-white p-3 rounded-2xl border border-gray-200/80 shadow-xs">
          
          {/* Search Input */}
          <div className="relative flex-1">
            <Search
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
            />
            <input
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-gray-50/80 border border-gray-200 rounded-xl pl-11 pr-4 py-3 text-sm text-gray-800 placeholder:text-gray-400 outline-none focus:bg-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/15 transition"
            />
          </div>

          {/* Category Dropdown */}
          <div className="relative md:w-52">
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full appearance-none bg-gray-50/80 border border-gray-200 rounded-xl pl-4 pr-10 py-3 text-sm font-medium text-gray-700 outline-none focus:bg-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/15 transition cursor-pointer"
            >
              <option value="all">All Categories</option>
              <option value="beauty">Beauty</option>
              <option value="fragrances">Fragrances</option>
              <option value="furniture">Furniture</option>
              <option value="groceries">Groceries</option>
            </select>
            <ChevronDown
              size={18}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
            />
          </div>

          {/* Sorting Dropdown */}
          <div className="relative md:w-52">
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="w-full appearance-none bg-gray-50/80 border border-gray-200 rounded-xl pl-4 pr-10 py-3 text-sm font-medium text-gray-700 outline-none focus:bg-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/15 transition cursor-pointer"
            >
              <option value="default">Default Sorting</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="name-asc">Name: A to Z</option>
            </select>
            <ChevronDown
              size={18}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
            />
          </div>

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
          <><div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">

            {paginatedProducts.map((item) => (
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
                      // src={item.thumbnail.replace(
                      //   'https://cdn.dummyjson.com',
                      //   '/images'
                      // )}
                      src={item.thumbnail}
                      className="h-full w-full object-contain group-hover:scale-110 transition duration-500" />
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

                    <span className={`text-xs font-medium px-3 py-1 rounded-full ${item.stock > 0
                        ? 'bg-green-100 text-green-700'
                        : 'bg-red-100 text-red-700'}`}>
                      {item.stock > 0 ? 'In Stock' : 'Out of Stock'}
                    </span>
                  </div>

                  {/* Add To Cart */}
                  <button
                    disabled={item.stock <= 0}
                    onClick={() => {
                      dispatch(addToCart(item))
                      // console.log("after dispatch, Redux State:", store.getState());
                    } }
                    className="w-full mt-5 flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 disabled:bg-gray-300 disabled:cursor-not-allowed text-white py-3 rounded-xl font-semibold transition"
                  >
                    <ShoppingCart size={19} />
                    Add To Cart
                  </button>
                </div>
              </div>
            ))}

          </div>
          <div className="flex items-center justify-center gap-3 mt-10">
  <button
    type="button"
    onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
    disabled={currentPage === 1}
    className="px-4 py-2 text-sm font-medium rounded-lg border border-gray-200 bg-white text-gray-700 shadow-xs transition hover:bg-gray-50 hover:border-gray-300 disabled:opacity-45 disabled:pointer-events-none"
  >
    Prev
  </button>

  <span className="px-4 py-2 text-sm font-medium rounded-lg bg-gray-50 border border-gray-200/80 text-gray-600">
    Page <strong className="font-semibold text-gray-900">{currentPage}</strong> of{' '}
    <strong className="font-semibold text-gray-900">{totalPages}</strong>
  </span>

  <button
    type="button"
    onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
    disabled={currentPage === totalPages}
    className="px-4 py-2 text-sm font-medium rounded-lg border border-gray-200 bg-white text-gray-700 shadow-xs transition hover:bg-gray-50 hover:border-gray-300 disabled:opacity-45 disabled:pointer-events-none"
  >
    Next
  </button>
</div>
            
            </>
        )}

      </section>
    </div>
  )
}

export default Home