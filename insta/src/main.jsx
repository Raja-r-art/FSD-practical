
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {createBrowserRouter,RouterProvider} from 'react-router-dom'
import ViewStory from './ViewStory.jsx'
import Profile from './Profile.jsx'
import Login from './Login.jsx'
import Signup from './Signup.jsx'
  
     const router=createBrowserRouter(
        [{
            path:'/login',
            element:<Login/>
        },
        {
            path:'/signup',
            element:<Signup/>
        },
        {
            path:'/',
            element:<App/>
        },
        {
           path:'/story/:id/:ret',
            element:<ViewStory/>
          },
          {
            path:"/profile",
            element:<Profile/>
          }
        ]
     )
createRoot(document.getElementById('root')).render(
 <RouterProvider router={router}/>
 
)
//json-server --watch db.json --port 3000