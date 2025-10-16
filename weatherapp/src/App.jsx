import "./App.css"
import Compo from "./components/ex-1/Compo"
import {Compo2} from "./components/ex-1/Compo2"
import LightDarkMode from "./components/ex-2/LightDarkMode"
import Todo from "./components/ex-3/Todo"

import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";  
import Home from "./components/ex-3/Home"
import TodoDetails from "./components/ex-3/TodoDetails"
import Weather from "./components/ex-4/Weather"
import React19 from "./components/ex-5/React19"
import Login from "./components/ex-6/Login"



function App() {


  return (
  <div className="container  mx-auto max-w-3xl  mt-10">
  {/* <Compo title="Good Morning" name='Alamin Hossen' age='22' /> */}
  {/* <LightDarkMode /> */}
 
   <RouterProvider router={appRoute} />
  </div>
  )
}

const appRoute = createBrowserRouter([
  {path: '/', element: <Home />},
  {path:'/about', element: <h1>Hi i am from about path</h1>  },
  {path: '/todo' , element: <Todo />},
  {path: '/todo/:id' , element: <TodoDetails />},
  {path: '/weather' , element: <Weather />},
  {path: '/react' , element: <React19 />},
  {path: '/login' , element: <Login />},
])


export default App
