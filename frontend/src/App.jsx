import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './App.css'
import Inbox from './components/Inbox'
import Navbar from './components/Navbar'
import Sidebar from './components/Sidebar'
import Body from './components/Body'
import Email from './components/Email'
import SendEmial from './components/SendEmial'
import Login from './components/Login'
import SignUp from './components/SignUp'
import { Toaster} from 'react-hot-toast'
const appRouter = createBrowserRouter([
  {
    path:'/',
    element:<Body/>,
    children:[
    {
      path:'/',
      element:<Inbox/>
    },
    {
      path:'/mail/:id',
      element:<Email/>
    },
  ]
  },
  {
    path:'/login',
    element:<Login/>
  },
   {
    path:'/signup',
    element:<SignUp/>
  }
])

function App() {
  

  return (
    <div className='bg-[#F6F8FC] h-screen'>
    <Navbar/>
    <RouterProvider router={appRouter}/>
    <div className='absolute w-[30%] bottom-0 right-20 z-10'>
      <SendEmial/>
    </div>
    <Toaster/>
    </div>
  )
}

export default App
