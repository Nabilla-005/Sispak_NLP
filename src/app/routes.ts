import { createBrowserRouter } from "react-router";
import Home from "./pages/Home";
import InputForm from "./pages/InputForm";
import Processing from "./pages/Processing";
import Results from "./pages/Results";
import NLPPage from "./pages/NLPPage";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Home,
  },
  {
    path: "/input",
    Component: InputForm,
  },
  {
    path: "/processing",
    Component: Processing,
  },
  {
    path: "/results",
    Component: Results,
  },
  {
    path: "/nlp",
    Component: NLPPage,
  }
]);
