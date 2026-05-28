import { createSlice } from "@reduxjs/toolkit";

const CartSlice =createSlice({
    name:"cart",
    initialState:{items:[]},
    reducers:{
        addItem:(state,action)=>{
            state.items.push(action.payload);
        },
        removeItem:(state)=>{
            state.items.pop();
        },
        clearCart:(state)=>{
            state.items.length=0;
        }
    },
})

const LogStatus=createSlice({
    name:"loginstatus",
    initialState:{isLogin:false},
    reducers:{
        changeStatus:(state,action)=>{
            state.isLogin=action.payload;
        },
    },
})

export const{addItem,removeItem,clearCart} = CartSlice.actions;
export const{changeStatus} = LogStatus.actions;

export const loginReducer= LogStatus.reducer;
export const cartReducer=CartSlice.reducer;
