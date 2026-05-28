import { Link } from "react-router";

const LogoutPage =()=>{
    return(
        <div className="bg-gray-100 h-170">
            <div className="">
                <img className="w-180 h-130 mx-auto " src="https://chatgpt.com/backend-api/estuary/public_content/enc/eyJpZCI6Im1fNjk3ODg3NmY0ZGM4ODE5MWExOWM5MTVhNzJhNWU3ODc6ZmlsZV8wMDAwMDAwMGE1ZjQ3MWZkOGRjZmY4YzYwYmViYTJjZSIsInRzIjoiMjA0ODAiLCJwIjoicHlpIiwiY2lkIjoiMSIsInNpZyI6IjhlYmMzZmU3NmQ5Y2M1ODQ3ODVmNGZlM2VkZjM0MjZmNTNmYzFjMzM0NWNiMGZkMDA3OGU0OWIzOGVjYjA0MzEiLCJ2IjoiMCIsImdpem1vX2lkIjpudWxsLCJjcyI6bnVsbCwiY3AiOm51bGwsIm1hIjpudWxsfQ=="/>
                <h1 className="text-center text-3xl font-sans font-semibold absolute left-100 top-140">OOPS! You have been logged out🚨</h1>
                <Link to="/"><button className="bg-orange-500 text-white p-3 hover:cursor-pointer font-bold mx-auto block shadow-2xl absolute left-136 top-157">GO TO HOME PAGE →</button></Link>
            </div>
        </div>
    )
}

export default LogoutPage;