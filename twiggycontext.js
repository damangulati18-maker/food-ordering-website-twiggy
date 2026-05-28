//this js file will store contexts only. Context is a pace where the data to be frequently used by any component in app is stored to avoid props drilling
import { createContext } from "react";

const userdatacontext=createContext({
    logginuser: "guest12345",
})
export default userdatacontext;