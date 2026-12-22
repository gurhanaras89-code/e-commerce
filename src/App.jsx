import AppRouter from "./routes/AppRouter";
import "./App.css";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { verifyToken } from "./store/actions/clientActions";
import { fetchCategories } from "./store/actions/productActions";

function App() {
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(verifyToken());
    dispatch(fetchCategories()).catch(() => {});
  }, [dispatch]);
  return <><AppRouter /><ToastContainer position="top-center" /></>;
}

export default App;
