import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { BugReportForm } from './components/Pages/Form'
import { Toaster } from './components/ui/sonner'



const App = () => {
const router = createBrowserRouter([
  {
    path: "/",
    element: <BugReportForm/>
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