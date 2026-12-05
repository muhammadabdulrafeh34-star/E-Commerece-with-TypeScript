// import React from 'react'
// import { clearWishList } from '../features/wishList/wishList'
// import { useAppSelector } from '../hooks/reduxHooks'

// function wishList() {
//     const wishList = useAppSelector((item) => item.wishList.wishListItems)
//   return (
//     <div>
//       {wishList.map((item) => 
//         <div
//         key={item.id}
//         >
//         <div className="flex-1 text-center sm:text-left">
//                   <h2 className="font-semibold text-lg text-gray-800">
//                     {item.title}
//                   </h2>

//                   <p className="text-gray-500 mt-2">
//                     Price: ${item.price}
//                   </p>
//           </div>
//         </div>
//     )}
//     </div> 
//   )
// }

// export default wishList


import { Link } from 'react-router-dom'
import { useAppSelector, useAppDispatch } from '../hooks/reduxHooks'
import { removeFromWishList, clearWishList } from '../features/wishList/wishList'
import { ShoppingCart, Trash2, Heart, ArrowLeft } from 'lucide-react'

function WishList() {
  const dispatch = useAppDispatch()
  const wishList = useAppSelector((state) => state.wishList.wishListItems)

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-5">
      <div className="max-w-6xl mx-auto">

        {/* Wishlist Header */}
        <div className="flex flex-col sm:flex-row justify-between items-center mb-10 gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-800 flex items-center gap-3">
              <Heart className="text-red-500" size={32} />
              My Wishlist
            </h1>
            <p className="text-gray-500 mt-2">
              {wishList.length} products saved for later
            </p>
          </div>

          {wishList.length > 0 && (
            <button
              onClick={() => dispatch(clearWishList())}
              className="flex items-center gap-2 bg-red-500 hover:bg-red-600 text-white px-5 py-3 rounded-xl transition"
            >
              <Trash2 size={18} />
              Clear Wishlist
            </button>
          )}
        </div>

        {/* Empty Wishlist */}
        {wishList.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-sm p-12 text-center">
            <Heart size={65} className="mx-auto text-gray-300 mb-5" />
            <h2 className="text-2xl font-bold text-gray-800">
              Your Wishlist is Empty
            </h2>
            <p className="text-gray-500 mt-3 mb-7">
              You haven't added any products to your wishlist yet.
            </p>
            <Link
              to="/"
              className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-xl transition"
            >
              <ArrowLeft size={18} />
              Explore Products
            </Link>
          </div>
        ) : (

          /* Wishlist Products */
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {wishList.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-2xl shadow-sm hover:shadow-lg transition overflow-hidden"
              >
                <div className="bg-gray-100 h-56 flex items-center justify-center p-5">
                  <img
                    src={item.thumbnail.replace(
                      'https://cdn.dummyjson.com',
                      '/images'
                    )}
                    alt={item.title}
                    className="h-full w-full object-contain"
                  />
                </div>

                <div className="p-5">
                  <h2 className="font-bold text-lg text-gray-800 line-clamp-1">
                    {item.title}
                  </h2>

                  <p className="text-indigo-600 font-bold text-xl mt-3">
                    ${item.price}
                  </p>

                  <div className="flex gap-3 mt-5">
                    <Link
                      to={`/ProductDetailPage/${item.id}`}
                      className="flex-1 text-center bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-xl transition text-sm font-semibold"
                    >
                      View Product
                    </Link>

                    <button
                      onClick={() => dispatch(removeFromWishList(item.id))}
                      className="bg-red-50 hover:bg-red-100 text-red-500 p-3 rounded-xl transition"
                      title="Remove from Wishlist"
                    >
                      <Trash2 size={20} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default WishList
