import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import "bootstrap/dist/css/bootstrap.min.css";

// import App from "./App";

import { createBrowserRouter, RouterProvider } from "react-router-dom";
import RootLayout from "./pages/RootLayout";
// import AddPost from "./pages/AddPost";
// import EditPost from "./pages/EditPost";
// import Details from "./pages/Details";
import Index from "./pages/Index";
import ErrorPage from "./pages/ErrorPage";
import { Provider } from "react-redux";
import store from "./state";
import { Suspense } from "react";

const AddPost = React.lazy(() => import("./pages/AddPost"));
const EditPost = React.lazy(() => import("./pages/EditPost"));
const Details = React.lazy(() => import("./pages/Details"));

// const postParamHandler = (data) => {
//   console.log("loader");
//   console.log(data);
//   console.log(data.params.id);
//   if(isNaN(data.params.id)){
//     console.log('string');
//     throw new Response("Bad Request", {statusText: 'please make sure to insert correct post id' , status: 400 });
//   }
// }
const postParamHandler = ({ params }) => {
  if (isNaN(params.id)) {
    throw new Response("Bad Request", {
      statusText: "please make sure to insert correct post ID",
      status: 400,
    });
  }
};


// const router = createBrowserRouter([
//   {
//     path: "/",
//     element: <RootLayout />,
//     errorElement: <ErrorPage />,
//     children: [
//       {index: true , element: <Index />},
//       {path: "post", element: <Index />},
//       {path: "post/add", element: <AddPost /> },
//       {
//         path: "post/:id", 
//         element: <Details />,
//         loader : postParamHandler,
//       },
//       {path: "post/:id/edit", element: <EditPost/> , loader: postParamHandler}
//     ],
//   },
// ]);

const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    errorElement: <ErrorPage />,
    children: [
      { index: true, element: <Index /> },
      { path: "post", element: <Index /> },
      {
        path: "post/add",
        element: (
          <Suspense fallback="loading please wait...">
            <AddPost />
          </Suspense>
        ),
      },
      {
        path: "post/:id",
        element: (
          <Suspense fallback="loading please wait...">
            <Details />
          </Suspense>
        ),
        loader: postParamHandler,
      },
      {
        path: "post/:id/edit",
        element: (
          <Suspense fallback="loading please wait...">
            <EditPost />
          </Suspense>
        ),
        loader: postParamHandler,
      },
    ],
  },
]);

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  // <React.StrictMode>
    <Provider store={store}>
     <RouterProvider router={router} /> {/* </RouterProvider> */}
    </Provider>
  // {/* </React.StrictMode> */}
);

