import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Calculator from "./page/Caculadora/index";
import Aulasaxios from "./page/Aulasaxios";
import PaginaNotfalde from "./page/notfalde";

function AppRouter(){
    return(
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Navigate to="/Aulasaxios" replace />} />
                <Route path="/Aulasaxios" element={<Aulasaxios />} />
                <Route path="/pagina-not-found" element={<PaginaNotfalde />} />
                <Route path="/calculadora" element={<Calculator/>} />
            </Routes>
        </BrowserRouter>

    );
}

export default AppRouter;