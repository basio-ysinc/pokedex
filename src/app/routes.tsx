import { Layout } from "@/shared/components/Layout";
import { createBrowserRouter } from "react-router-dom";
import { DetailPage } from "./pages/DetailPage";
import { HomePage } from "./pages/HomePage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      {
        path: "/pokemon/:id",
        element: <DetailPage />,
      },
    ],
  },
]);
