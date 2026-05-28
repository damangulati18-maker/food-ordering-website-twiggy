import { Link } from "react-router";
import { useDispatch } from "react-redux";
import { changeStatus } from "./storeslices";

const SignupPage=()=>{

    const send=useDispatch();
    return(
        <div className="bg-gray-100 h-160">
            <div className="flex">
                <div className="relative mt-10 mb-8 ml-70">
                    <img className="h-140 w-160" src="https://img.freepik.com/free-photo/top-view-food-frame-with-salad-copy-space_23-2148247872.jpg"/>
                    <p className="absolute top-1/2 left-28 -translate-x-1/2 -translate-y-1/2  text-white text-3xl font-bold px-2 py-2 rounded">Welcome to Twiggy🍽️</p>
                </div>
                <div className="mr-70 mt-10 mb-8 h-140 bg-white w-200">
                        <div>
                            <h1 className="text-center text-3xl font-semibold font-sans p-4 underline">SignUp</h1>
                        </div>
                        <div>
                            <h3 className="px-14 py-3 font-medium font-sans text-2xl mt-6">Username</h3>
                            <input className="border border-gray-500 mx-14 px-4 h-9 w-70 text-gray-500" type="text" placeholder="Enter Username"></input>
                        </div>
                        <div>
                            <h3 className="px-14 py-3 font-medium font-sans text-2xl mt-6">Create password</h3>
                            <input className="border border-gray-500 mx-14 px-4 h-9 w-70 text-gray-500" type="password" placeholder="Enter password"></input>
                        </div>
                        <div>
                            <h3 className="px-14 py-3 font-medium font-sans text-2xl mt-6">Confirm password</h3>
                            <input className="border border-gray-500 mx-14 px-4 h-9 w-70 text-gray-500  mb-4" type="password" placeholder="Re-enter password"></input>
                       </div>
                       <div>
                            <Link to="/"><button className="bg-orange-400  w-23 h-11 ml-35 mt-6 text-white border border-orange-500 rounded-2xl hover:cursor-pointer  hover:bg-white hover:text-orange-500 transition duration-200 font-medium" onClick={()=>{send(changeStatus(true))}}>SignUp →</button></Link>
                       </div>
                </div>
            </div>
        </div>
    )
}

export default SignupPage;
