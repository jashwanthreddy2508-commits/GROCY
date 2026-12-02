
import {Navigate,Outlet} from "react-router-dom";

export const Private = () => {
  
    const islogin = localStorage.getItem("user");
    if(!islogin){
        return <Navigate to="/login" replace={true} />
    }
    return <Outlet />

}

export const Protected=()=>{

    let islogin=localStorage.getItem("user");

    if(islogin){
        return <Navigate to="/productlist" replace={true} />
    }
    return <Outlet />

}