import { Link } from "react-router";
import { useDispatch } from "react-redux";
import { changeStatus } from "./storeslices";

const LoginPage=()=>{
    const send=useDispatch();
    return(
        <div className="bg-gray-100 min-h-screen p-20">
            <div className="bg-white m-auto w-130 h-175">
                <div className="relative mb-8">
                    <img className="h-33 w-130" src="https://png.pngtree.com/background/20210711/original/pngtree-food-overlooking-simple-orange-e-commerce-poster-background-picture-image_1067799.jpg"/>
                    <h1 className="absolute inset-0 flex items-center justify-center  text-4xl font-semibold text-white underline font-sans">Log in</h1>
                </div>
                
                <div>
                    <h3 className="px-14 py-3 font-medium font-sans text-2xl mt-6">Username</h3>
                    <input className="border border-gray-500 mx-14 px-4 h-9 w-100 text-gray-500  mb-4" type="text" placeholder="Enter Username"></input>
                </div>
                <div>
                    <h3 className="px-14 py-3 font-medium font-sans text-2xl">Password</h3>
                    <input className="border border-gray-500 mx-14 px-4 h-9 w-100 text-gray-500" type="password" placeholder="Enter password"></input>
                </div>
                <div className="flex items-center justify-center mt-10">
                    <Link to="/"><button className="bg-orange-500  w-23 h-11 mb-4  text-white border border-orange-500 rounded-2xl hover:cursor-pointer  hover:bg-white hover:text-orange-500 transition duration-200 font-medium" onClick={()=>{send(changeStatus(true))}}>LogIn →</button></Link>
                </div>
                <div className="flex items-center my-7 mx-9">
                    <hr className="w-full border-gray-400"></hr>
                    <p className="absolute left-1/2 -translate-x-1/2 bg-white px-3 text-gray-500">OR</p>
                </div>
                <div className="flex justify-center items-center mt-10">
                       <div className="w-100 h-9 border border-b-gray-500 flex items-center justify-center">
                            <img className="w-5 h-4 my-2 hover:cursor-pointer" src="https://mailmeteor.com/logos/assets/PNG/Gmail_Logo_512px.png"/>
                            <span className="text-gray-950 py-1 px-2 hover:cursor-pointer">Login with google</span>
                       </div>
                </div>
                <div className="px-5 py-8 text-lg font-light font-sans flex items-center justify-center">
                    <span className="text-gray-600 hover:cursor-default">New to Twiggy? <Link to="/signup"><span className="text-orange-500">Create account</span></Link></span>
                </div>
                
            </div>
        </div>
    )
}

export default LoginPage;