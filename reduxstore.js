import { configureStore } from "@reduxjs/toolkit";
import  { loginReducer,cartReducer } from "./storeslices";//here we import in brackets as they both are named exports not default exports


const StoreRedux =configureStore({
    reducer:{
        cart:cartReducer,
        loginstatus:loginReducer,
    }
});


export default StoreRedux;