import AppRouter from "./routes/AppRouter";
import "./App.css";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";
import { verifyToken } from "./store/actions/clientActions";
import { fetchCategories } from "./store/actions/productActions";

function App() {
  const dispatch = useDispatch();
  const [authReady, setAuthReady] = useState(() => !localStorage.getItem("token"));

  useEffect(() => {
    dispatch(fetchCategories()).catch(() => {});
  }, [dispatch]);

  useEffect(() => {
    if (authReady) return undefined;
    let mounted = true;
    dispatch(verifyToken())
      .catch(() => {
        toast.error("Oturum doğrulanamadı. Lütfen tekrar deneyin.");
      })
      .finally(() => {
        if (mounted) setAuthReady(true);
      });
    return () => { mounted = false; };
  }, [authReady, dispatch]);

  return <>
    {authReady ? <AppRouter /> : <main role="status" aria-live="polite">Oturum doğrulanıyor...</main>}
    <ToastContainer position="top-center" />
  </>;
}

export default App;
