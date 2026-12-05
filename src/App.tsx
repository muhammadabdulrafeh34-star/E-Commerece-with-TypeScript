  import './App.css'
  import RootLayout from "./components/Navbar/RootLayout"
  import CartPages from './Pages/cartPages'
  import Home from "./Pages/Home"
  import { createBrowserRouter, RouterProvider } from "react-router-dom"
  import ProductDetailPage from "./Pages/ProductDetailPage"
  import WishList from "./Pages/wishList"

  const router = createBrowserRouter([
    {
      path : "/",
      element : <RootLayout/>,
      children:[
    {
      path: "/",
      element: <Home />,
    },
    {
      path: "/ProductDetailPage/:id",
      element: <ProductDetailPage />,
    },
    { 
      path: "/cart",
      element: <CartPages/>,
    },
    {
      path: "wishlist",
      element: <WishList />,
    },
  ]
  }
  ])
    
    

  function App() {
    return(
      <div>
        <RouterProvider router={router} />
      </div>
    )
  }

  export default App;