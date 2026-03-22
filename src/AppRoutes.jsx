import { lazy } from "react";
import { Suspense } from "react";
import loader from "./assets/images/loader.gif"
import { Routes, Route } from "react-router-dom";
import HomePage from "./pages";



function AppRoutes() {

  return (
    <>
      <Suspense fallback={
        <div className=" flex items-center justify-center h-screen">
          <img src={loader || "/placeholder.svg"} className="w-60" />
        </div>
      }>
        <Routes>
          
          <Route path="/"  element={<HomePage />} />    

        </Routes>
      </Suspense>

    </>
  );
}

export default AppRoutes;
