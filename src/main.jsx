import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router";
import User from "./component/User.jsx";
import UserDeatails from "./component/UserDeatails.jsx";
import Update from "./component/Update.jsx";
const router = createBrowserRouter([
  {
    path: "/",
    Component: App,
  },
  {
    path: "user/:id",
    loader: ({ params }) => fetch(`http://localhost:3000/users/${params.id}`),
    Component: UserDeatails,
  },
  {
    path: "update/:id",
    loader: ({ params }) => fetch(`http://localhost:3000/users/${params.id}`),
    Component:Update
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router}></RouterProvider>
  </StrictMode>
);
