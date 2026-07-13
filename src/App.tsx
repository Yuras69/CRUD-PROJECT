import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { BugReportForm } from './components/Pages/Form'



const App = () => {
const router = createBrowserRouter([
  {
    path: "/",
    element: <BugReportForm/>
  }
  
])
  return (
     <RouterProvider router={router} />
   
  )
}

export default App