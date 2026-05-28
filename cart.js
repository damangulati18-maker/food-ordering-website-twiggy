import { useSelector } from "react-redux";
import { Link } from "react-router";
import { useDispatch } from "react-redux";
import { clearCart } from "./storeslices";

const Cartitems =()=>{
    const CartRead2=useSelector((store)=>store.cart.items);
    const send=useDispatch();
    //console.log(CartRead2);
    if(CartRead2.length==0)
    {
        return(
            <div className="bg-gray-50 h-screen">
                <img className="w-65 m-auto h-75 pt-5 pb-5" src="https://cdn-icons-png.flaticon.com/512/16961/16961608.png"></img>
                <div className="font-bold text-xl text-center p-2">Your cart is empty</div>
                <div className="text-center text-gray-600 pb-8">Go to home page and start building your cart now</div>
                <Link to="/"><button className="bg-orange-500 text-white p-3 hover:cursor-pointer font-bold mx-auto block">SEE RESTAURANTS NEAR YOU</button></Link>
            </div>
        )
    }   
    return(
            <div className="bg-gray-100 ">
                <div className="bg-gray-100 h-13">
                </div>
                <div className="bg-white w-180 m-auto p-5">
                    {CartRead2.map((j,index)=>(
                        <div key={j?.card?.info?.id} className="flex justify-between items-center">
                            <div className="flex flex-col">
                                <span>{j?.card?.info?.name}</span>
                                <span className="mt-1  m-3">-₹{j?.card?.info?.price/100}</span>
                            </div>
                            <div>
                                <img className="w-18 h-18 m-5 border border-gray-400 rounded-2xl" src={"https://media-assets.swiggy.com/swiggy/image/upload/w_208,h_208,c_fit/" + j?.card?.info?.imageId}/> 
                            </div>
                        </div>
                    ))}
                </div>
                <div className="w-180 flex m-auto justify-between py-4 px-5">
                    <button className="bg-orange-500 font-bold p-3 text-white border border-orange-500 rounded-2xl hover:cursor-pointer hover:bg-white hover:text-orange-500 transition duration-200" onClick={()=>send(clearCart())}>🗑️Clear Cart</button>
                    <button className="bg-orange-500 font-bold p-3 text-white border border-orange-500 rounded-2xl hover:cursor-pointer  hover:bg-white hover:text-orange-500 transition duration-200">Place Order→</button>
                </div>
            </div>
    )
}
export default Cartitems;