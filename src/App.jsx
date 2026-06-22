import 'bootstrap/dist/css/bootstrap.min.css'
import '@popperjs/core/dist/cjs/popper.js'
import 'bootstrap/dist/js/bootstrap.min.js'
import 'bootstrap-icons/font/bootstrap-icons.css'
import Produto from './componentes/Produto'
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Menu from './componentes/Menu'
import Home from './componentes/Home'

const router = createBrowserRouter([
  {
    path: "/",
    element: <Menu />,
    children: [
      {
        index: true,
        element: <Home />,
      }  ,
      {
        path : "/video_games",
        element : <Produto/>
      }   
    ]
  }

]);

function App() {

  return (
    <RouterProvider router={router} />
  );
}

export default App;