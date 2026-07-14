import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { BugReportForm } from './components/Pages/Form'
import { Toaster } from './components/ui/sonner'
import RegisterForm from './components/Pages/Register'



const App = () => {
const router = createBrowserRouter([
  {
    path: "/",
    element: <BugReportForm/>
  },
  {
    path: "/register",
    element: <RegisterForm/>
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