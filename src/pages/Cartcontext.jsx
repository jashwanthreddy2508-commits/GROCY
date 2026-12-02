import { useState } from "react";
import { Cartcontext } from "./cart-context";


const Cartprovider=({children})=>{

    let [cart,setcart]=useState([]);

    const addtocart=(product)=>{
        setcart((prev)=>[...prev,product]);
    };

    const removefromcart=(productId)=>{
        setcart((prev)=>prev.filter((item)=>item.id !==productId));
    };

    const isincart = (productId) => cart.some((item) => item.id === productId);

    let cartsize=cart.length;
return(
    <Cartcontext value={{
        cart,
        cartsize,
        addtocart,
        removefromcart,
        isincart,
        }
    }>
        {children}
    </Cartcontext>
)
}

export default Cartprovider