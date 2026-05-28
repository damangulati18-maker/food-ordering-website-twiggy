import React, { useContext } from "react";
import ReactDOM from "react-dom/client";
import {useState,useEffect} from "react";
import { createBrowserRouter,RouterProvider,Outlet,Link } from "react-router";
import About from "./twiggyabout";
import Help from "./twiggyhelp";
import Error from "./twiggyerror";
import RestaurantMenu from "./twiggymenu";
import Help from "./twiggyhelp";
import StoreRedux from "./reduxstore";
import { Provider } from "react-redux";
import { useSelector } from "react-redux";
import Cartitems from "./cart";
import LoginPage from "./LoginPage";
import SignupPage from "./SignupPage";
import { useDispatch } from "react-redux";
import { changeStatus } from "./storeslices";
import LogoutPage from "./LogoutPage";

 const Header = () =>{ 
    
    const status=useSelector((store)=>store.loginstatus.isLogin);
    const CartRead = useSelector((store)=>store.cart.items);
    const dispatch = useDispatch();
 
    return(
        <div className="flex justify-between">
            <div className="logo-container">
                <img className="w-25 h-30" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQUCIXB7HgsGHPLbgLzCEIOLCH-c9F78GIETg&s" ></img>
            </div>
            <div>
                <h3 className=" absolute left-25 top-10 font-extrabold text-3xl text-orange-500 items-center">Twiggy</h3>
            </div>
            <div className="flex items-center">
                <ul className="flex p-6 m-1 items-center">
                    <li><Link className="p-2 m-3 text-2xl font-sans hover:text-orange-500 hover:underline font-medium hover:transition 100ms" to="/">Home</Link></li>
                    <li><Link className="p-2 m-3 text-2xl font-sans hover:text-orange-500 hover:underline font-medium hover:transition 100ms" to="/cart">Cart 🛒({CartRead.length})</Link></li>
                    <li><Link className="p-2 m-3 text-2xl font-sans hover:text-orange-500 hover:underline font-medium hover:transition 100ms" to="/about">About Us</Link></li>
                    <li><Link className="p-2 m-3 text-2xl font-sans hover:text-orange-500 hover:underline font-medium hover:transition 100ms" to="/help">Help ⓘ</Link></li>
                    {!status ?(<Link to="/login"><button className="pl-2 ml-3 mt-1 text-2xl font-sans hover:text-orange-500 hover:underline font-medium hover:cursor-pointer">Login</button></Link>):
                    (<Link to="/logout"><button className="pl-2 ml-3 mt-1 text-2xl font-sans hover:text-orange-500 hover:underline font-medium hover:cursor-pointer" onClick={() => dispatch(changeStatus(false))}>Logout</button></Link>)}
                    <li><img className="h-9 w-12 hover:cursor-pointer" src="data:image/png;base64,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"/></li>
                </ul>
            </div>
        </div>
    )
} 

const RestaurantCard = ({restaurants}) =>{
    //we create seperate component for restauranr cards as we need them multiple times so we will create only one and call it in div that has the cards
    //in info write star rating,time for delivery,amount for two
    return(
        <div className=" bg-white p-1 w-56 h-108 my-2.5 mx-2 overflow-hidden hover:border border-gray-300 hover:rounded-3xl">
            <img src={"https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_660/"+restaurants.info.cloudinaryImageId} className="m-3 w-11/12 h-44 rounded-3xl"/>
            <div style={{display:"flex",justifyContent:"space-between"}}>
                <h3 className="m-2 font-bold text-xl">{restaurants.info.name }</h3>
                <p className="mt-2 mr-2.5">{restaurants.info.avgRating}<span className="text-green-600">★</span></p>
            </div>
            <h5 className="font-['Times_New_Roman',Times,serif] m-3 text-gray-500 font-semibold">{restaurants.info.cuisines.join(" , ")}</h5>
            <h5 className="font-['Times_New_Roman',Times,serif] m-3 text-gray-500 font-semibold text-base">{restaurants.info.locality+" , "+restaurants.info.areaName}</h5> 
            <h5 className="font-['Times_New_Roman',Times,serif] m-3 text-gray-500 font-semibold">{restaurants.info.costForTwo}</h5>
        </div>
        
    )
}

const Withopenlabel = (RestaurantCard) =>{
    return (args) =>{
        return(
            <div>
                <label className="bg-gray-800 text-white absolute mx-2 my-1 px-3 py-1 rounded-2xl">Open</label>
                <RestaurantCard {...args}/>
            </div>
        );
    };
};

const Body = () =>{
    function ratingfilter(x)
    {
        return x.info.avgRating>4.3;
    }
    function searchfilter(y)
    {
        return y.info.name.toLowerCase().includes(searchtxt.toLowerCase());
    }

    const [restaurants,setRestaurants]=useState([]);//this is empty and it will fill when the displaydata function will be called and whoch will be called at end beacuse it is called in useEffect hook
    const [searchtxt,setSearchtxt]=useState("");//this variable will store the name of searched restaurant
    const [searchedres,setSearchedres]=useState([]);//this will store only searched restaurants so that it does not update the original list which we need to haev all restaurants when we search again
    const RestaurantCardOpen=Withopenlabel(RestaurantCard);

    const displaydata =async () =>{
        const data=await fetch("https://www.swiggy.com/dapi/restaurants/list/v5?lat=31.63464429999999&lng=74.8890037&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING");
        const json=await data.json();
        const restaurantData =
        json?.data?.cards
        ?.find((c) => c?.card?.card?.gridElements?.infoWithStyle?.restaurants)
        ?.card?.card?.gridElements?.infoWithStyle?.restaurants || [];
        setRestaurants(restaurantData);//here we call a fn which is used to update a variable made by hook and here that variable holds the list of restaurants now we want to update the list with only those restaurants that are fetched from api
        setSearchedres(restaurantData);//we are copying data to a secondary array as it will show all restaurants in start and when we search it fiter out from original array and story in this 
        //console.log(restaurantData);
    }
    useEffect(()=>{
        displaydata();
    },[])//this will run at last means when the body functions last line will render after that it will fill restaurants variable with data and since the restaurants variable is crested with hook so when ever data of restaurants variable change it is instantly updated and will be shown on our webpage

    if(restaurants.length==0)//this is called conditional rendering
    {
        return(
            <div className="flex p-5 flex-wrap">
                <div className="p-1 h-72 w-56 bg-gray-100 mx-2 my-2.5"></div>
                <div className="p-1 h-72 w-56 bg-gray-100 mx-2 my-2.5"></div>
                <div className="p-1 h-72 w-56 bg-gray-100 mx-2 my-2.5"></div>
                <div className="p-1 h-72 w-56 bg-gray-100 mx-2 my-2.5"></div>
                <div className="p-1 h-72 w-56 bg-gray-100 mx-2 my-2.5"></div>
                <div className="p-1 h-72 w-56 bg-gray-100 mx-2 my-2.5"></div>
                <div className="p-1 h-72 w-56 bg-gray-100 mx-2 my-2.5"></div>
                <div className="p-1 h-72 w-56 bg-gray-100 mx-2 my-2.5"></div>
                <div className="p-1 h-72 w-56 bg-gray-100 mx-2 my-2.5"></div>
                <div className="p-1 h-72 w-56 bg-gray-100 mx-2 my-2.5"></div>
                <div className="p-1 h-72 w-56 bg-gray-100 mx-2 my-2.5"></div>
                <div className="p-1 h-72 w-56 bg-gray-100 mx-2 my-2.5"></div>
                <div className="p-1 h-72 w-56 bg-gray-100 mx-2 my-2.5"></div>
                <div className="p-1 h-72 w-56 bg-gray-100 mx-2 my-2.5"></div>
                <div className="p-1 h-72 w-56 bg-gray-100 mx-2 my-2.5"></div>
            </div>
        )
    }
    return(
        <div className="body">
            <div className="flex justify-center items-center p-10">
                <input type="text" placeholder="Search for restaurants" className=" border border-gray-500 rounded-2xl w-135 h-11 m-5 p-6 font-medium text-lg" value={searchtxt} onChange={(e)=>{setSearchtxt(e.target.value)}}/>
                <button className=" bg-orange-500 border-orange-500 p-3 text-white rounded-full h-13 w-13 items-center text-center hover:cursor-pointer text-2xl" onClick={()=>{const searchedlist=restaurants.filter(searchfilter);
                    setSearchedres(searchedlist);
                }}>→</button>
            </div>
            <div>
            </div>
            <div className="text-center font-sans text-4xl m-10 font-medium ">
                <h1 className="m-2 p-4">What's on your mind today?</h1>
                <div className="flex p-4">
                    <img className="w-45 h-35" src="https://media.istockphoto.com/id/520410807/photo/cheeseburger.jpg?s=612x612&w=0&k=20&c=fG_OrCzR5HkJGI8RXBk76NwxxTasMb1qpTVlEM0oyg4="/>
                    <h6 className="absolute left-21 top-142 font-extralight font-serif hover:cursor-pointer text-gray-600">Burger</h6>
                    <img className="w-45 h-35" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRX_GbCsmCDsSuw0GcJ4G_Y8mfjqbBzFKwGSQ&s"/>
                    <h6 className="absolute left-72 top-142 font-extralight font-serif hover:cursor-pointer text-gray-600">Pizza</h6>
                    <img className="w-45 h-35" src="https://img.freepik.com/premium-photo/indian-cuisine-pulao-white-background_55610-497.jpg"/>
                    <h6 className="absolute left-118 top-142 font-extralight font-serif hover:cursor-pointer text-gray-600">Rice</h6>
                    <img className="w-45 h-35" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT5UMm4SPR8NqTHc2JJRBSQ2WAWOWIIdCim2g&s"/>
                    <h6 className="absolute left-156 top-142 font-extralight font-serif hover:cursor-pointer text-gray-600">Chicken</h6>
                    <img className="w-45 h-35" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR2fGZpkyeU8hwrWtvFgql_ql_7mToavWlktg&shttps://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR2fGZpkyeU8hwrWtvFgql_ql_7mToavWlktg&s"/>
                    <h6 className="absolute left-205 top-142 font-extralight font-serif hover:cursor-pointer text-gray-600">Juice</h6>
                    <img className="w-45 h-35" src="https://img.freepik.com/premium-photo/ice-cream-scoops-bowl-with-wafer-white-background_488220-3941.jpg"/>
                    <h6 className="absolute left-245 top-142 font-extralight font-serif hover:cursor-pointer text-gray-600">Ice Cream</h6>
                </div>
            </div>
            <div className="flex justify-center p-7 items-center">
                <h1 className="font-sans text-4xl font-medium p-5 mb-7 mt-12">Discover top rated restaurants near you</h1>
                <button className=" bg-orange-500 border-orange-500 p-3 mt-12 text-white rounded-full h-13 w-13 items-center text-center hover:cursor-pointer mb-6 text-2xl" onClick={()=>{const newlist=restaurants.filter(ratingfilter);
                setSearchedres(newlist);
                }}>&rarr;</button>
            </div>
            <div className="flex flex-wrap p-5 bg-gray-100">
                {searchedres.map((i) => (
                     <Link className="p-1 " to={"/restaurants/"+i.info.id+"/"+i.info.name} key={i.info.id}>
                        {
                            i.info.isOpen ?(
                                <RestaurantCardOpen restaurants={i}/>
                            ) :(
                                <RestaurantCard restaurants={i}/>//as the RestaurantCard is a comp with argument and argument is restaurants variable(which store list of all restaurants) and as retaurants is a list and we are mapping so we set argument as i which is a single restaurant 
                            )
                        }
                     </Link>//first here map function will run and display contents of restaurants of variablw which is empty 
                      ))}
            </div>
        </div>
    )// in map gn i is the iterator and it iterates through restaurants array of objects and i will first go at first object and so on so i=restaurants[0],restaurants[1] and so on
}
const AppLayout=()=>{
    //this is the miain component which will call other comps i.e-header,body,footer
    return(
        <Provider store={StoreRedux}>
            <div className="app">
                <Header/>
                <Outlet/>
            </div> 
       </Provider>
    )
};
const appRouter=createBrowserRouter([
    {
        path:"/",
        element:<AppLayout/>,
        children:[
            {
                path:"/",
                element:<Body/>,
            },
            {
                path:"/about",
                element:<About/>,
            },
            {
                path:"/help",
                element:<Help/>,
            },
            {
                path:"/cart",
                element:<Cartitems/>
            },
            {
                path:"/login",
                element:<LoginPage/>
            },
            {
                path:"/logout",
                element:<LogoutPage/>
            },
            {
                path:"/Signup",
                element:<SignupPage/>
            },
            {
                path:"/restaurants/:resid/:resname",
                element:<RestaurantMenu/>,
            }
        ],
        errorElement:<Error/>,
    }
    
])
const root=ReactDOM.createRoot(document.getElementById("root"));
root.render(<RouterProvider router={appRouter}/>);