import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { BugReportForm } from './components/Pages/Form'
import { Toaster } from './components/ui/sonner'
import RegisterForm from './components/Pages/Register'
import DetailsForm from './components/Pages/Details'



const App = () => {
const router = createBrowserRouter([
  {
    path: "/",
    element: <BugReportForm/>
  },
  {
    path: "/register",
    element: <RegisterForm/>
  },
  {
    path: "/details",
    element: <DetailsForm/>
  }
  
])
  return (
    <>
      <RouterProvider router={router} />
      <Toaster />
    </>
  )
}

export default App