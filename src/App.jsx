import './App.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { Home } from './Pages/Home'
import { About } from './Pages/About'
import { Contact } from './Pages/Contact'
import { Layout } from './components/Layout/Layout'
import { ErrorPage } from './Pages/ErrorPage'
import { Country } from './Pages/Country'

const router = createBrowserRouter([
  {
    path:'/',
    element:<Layout/>,
    errorElement:<ErrorPage/>,
    children:[
  {
    path:'/',
    element:<Home/>
  },
  {
    path:'about',
    element:<About/>
  },
  {
    path:'contact',
    element:<Contact/>
  },
  {
    path:'country',
    element:<Country/>
  }
    ]
  }
])



const App = () => {
  return(
   <RouterProvider router={router}></RouterProvider>
  )
  
}

export default App