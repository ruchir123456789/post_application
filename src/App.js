// import './App.css';
import Login from "./Pages/Login/Login.jsx"
import Register from "./Pages/Register/Register.jsx"
import { createBrowserRouter, RouterProvider, Route, Navigate, Outlet } from "react-router-dom";
import Navbar from "./Components/navbar/Navbar.jsx"
import Leftbar from "./Components/Leftbar/Leftbar.jsx"
import Rightbar from "./Components/Rightbar/Rightbar.jsx"
import Home from "./Pages/Home/Home.jsx"
import Profile from "./Pages/Profile/Profile.jsx"

import { DarkModeContext } from "./Components/context/darkModeContext.jsx";
import { AuthContext } from "./Components/context/authContext.jsx"

import "./style.scss"
import { useContext } from "react";

function App() {

  // const { currentUser } = useContext(AuthContext);
  const currentUser = true
  const { darkMode } = useContext(DarkModeContext)
  console.log(darkMode);

  const Layout = () => {
    return (
      <div className={`theme-${darkMode ? "dark" : "light"}`}>
        <Navbar />
        <div style={{ display: "flex" }}>
          <Leftbar />
          <div style={{ flex: 6 }}>< Outlet /></div>

          <Rightbar />
        </div>

      </div>
    )
  }

  const ProtectedRoute = ({ children }) => {
    if (!currentUser) {
      return <Navigate to="/login" />
    }

    return children
  }

  const router = createBrowserRouter(
    [{
      path: "/",
      element: <ProtectedRoute><Layout /></ProtectedRoute>,
      children: [
        {
          path: "/",
          element: <Home />
        },
        {
          path: "/Profile/:id",
          element: <Profile />
        },

      ]
    },



    {
      path: "/login",
      element: <Login />
    },
    {
      path: "/register",
      element: <Register />,
    },
    ]
  )




  return (
    <div className="App">
      {/* <h1>hello</h1> */}
      {/* <Login /> */}
      {/* <Register /> */}
      <RouterProvider router={router} />
    </div>
  );
}

export default App;
