import "./App.css";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from "./components/Home";
import Contact from "./components/Contact";
import About from "./components/About";
import Layout from "./components/Layout";
import { useSelector } from "react-redux";
import { themes } from "./utils/theme";
const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        index:true,
        element:<Home/>
      },
      {
        path: "/contact",
        element: <Contact />,
      },
      {
        path: "/about",
        element: <About />,
      },
    ],
  },
]);
function App() {
  const theme=useSelector(store=>store.app.theme)
  return (
    <div className="App" style={{fontFamily:themes[theme].fontFamily,background:themes[theme].background,color:themes[theme].textColor,transitionProperty:"all",transitionDuration:"2s"}}>
      <RouterProvider router={router}></RouterProvider>
    </div>
  );
}

export default App;
