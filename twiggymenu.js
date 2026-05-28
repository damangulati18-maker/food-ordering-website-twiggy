import { useState, useEffect } from "react";
import { useParams } from "react-router";
import menu from './dist/Menu.json';
import { useDispatch } from "react-redux";
import { addItem } from "./storeslices";
//here we come when url changesto /restaurants/+res id and we have applied link tag on every res card which take us to /restaurants/+i.info.id .
//i.info.id is unique restaurant id extracted from list of restaurants api so when we come here useParams extract the res id and we add that res id menu url of swiggy and than we can load menu items from that modified api
const Itemlist = ({ argforcomp }) => {
    const send=useDispatch();
    return (
        <div className="flex flex-col ">
            {argforcomp.map((i) => (
                <div key={i.card?.info?.id}>
                    <div className="bg-white mx-60">
                        <div className="px-6 py-1 font-medium pt-3 ">{i.card?.info?.name}</div>
                        <button className="bg-white shadow-lg text-green-600 text-base border border-green-600 p-1 m-1 rounded-2xl hover:cursor-pointer absolute left-235 mt-0.5 hover:bg-gray-100" onClick={()=>send(addItem(i))}>- ADD +</button>
                        <img className="h-20 px-6 " src={"https://media-assets.swiggy.com/swiggy/image/upload/w_208,h_208,c_fit/" + i.card.info.imageId} />
                        <span className="px-6 py-3 font-sans">₹{i.card?.info?.defaultPrice && i.card?.info?.defaultPrice / 100}</span>
                    </div>
                    <p className="px-6 mx-60 text-xs pb-9 pt-3 bg-white">{i.card?.info?.description}</p>
                    <div className="bg-gray-300 h-0.5 mx-60 "></div>
                </div>

            ))
            }
        </div>
    )
}


const RestaurantMenu = () => {         //this is the main function

    const { resid } = useParams();
    const { resname } = useParams();
    const categories = menu?.data?.cards[4]?.groupedCard?.cardGroupMap?.REGULAR?.cards.filter(c => c?.card?.card?.["@type"] === "type.googleapis.com/swiggy.presentation.food.v2.ItemCategory")
    //console.log(categories) 
    // this categories is an array which filter only those items from menu api which has an eleemnt called item category so that we can get an array of all caategories in menu of our restaurant
    function Categoryaccordian(i, index) {
        function Hidemenu() {
            if(openIndex === index){
                setOpenIndex(null);
            }
            else{
              setOpenIndex(index);
            }
          
        }

        return (
            <div>
                <div className="">
                </div>
                <div className="mx-60 flex justify-between p-2 bg-white ">
                    <span className="font-semibold text-base hover:cursor-pointer pl-3 py-2" onClick={Hidemenu}>{i.card?.card?.title} ({i.card?.card?.itemCards.length})</span>
                    <span className=" hover:cursor-pointer p-2" onClick={Hidemenu}>⌃</span>
                </div>
                <div className="bg-gray-200 h-1.5 mx-60"></div>
                <div>
                    {openIndex === index && (
                        <Itemlist argforcomp={i.card?.card?.itemCards} />
                    )}
                </div>
            </div>
        )
    }

    useEffect(() => { fetchmenu() }, []);

    const [resInfo, setResInfo] = useState(null);
    const [openIndex, setOpenIndex] = useState(null);
    //variable for handling accordian

    const fetchmenu = () => {
        //console.log('menu',menu)
        setResInfo(menu);//data is an object in api data which holds data about the restaurant menu
        //so now we have all api data in resInfo now we will use resInfo to fill data in menu which comes from api 
    }
    if (resInfo === null) {
        //until data is being fetched from api resInfo is empty so we show shimmer display once data is fetched resdInfo state variable recieve data we skip this part and move to next return
        return (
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
    return (
        <div className="bg-gray-100">
            <div className="ml-60">
                <h6 className="text-xs text-gray-400 pb-6 pt-4">Home / {menu?.data?.cards[2]?.card?.card?.info?.city} / {resname}</h6>
                <h1 className="text-3xl font-extrabold font-serif ml-4">{resname}</h1>
            </div>
            <div className="bg-white mt-9 ml-60 mr-64 rounded-2xl shadow-xl shadow-gray-600">
                <p className="px-5 py-2.5">{menu?.data?.cards[2]?.card?.card?.info?.avgRating}<span className="text-green-600">★</span> ({menu?.data?.cards[2]?.card?.card?.info?.totalRatingsString}) • ₹{menu?.data?.cards[2]?.card?.card?.info?.costForTwo / 100} for two</p>
                <p className="px-5 py-2.5 text-orange-600 underline font-semibold">{menu?.data?.cards[2]?.card?.card?.info?.cuisines[0]} 😋</p>
                <p className="px-5 pt-2.5 ">🟢 {menu?.data?.cards[2]?.card?.card?.info?.locality}</p>
                <p className="px-6 text-4xl text-gray-500 font-semibold">|</p>
                <p className="px-5 pb-2.5 pt-1">🔴 YOUR LOCATION ({menu?.data?.cards[2]?.card?.card?.info?.sla?.slaString})</p>
            </div>
            <div>
                <p className="mt-22 text-center mb-15">✦➸◇⟞ MENU ⟞◇➸✦</p>
            </div>
            <div>
                {
                    categories.map((i, index) => (
                        <div key={i.card?.card?.title}>
                            {Categoryaccordian(i, index)}
                        </div>
                    ))//this show we each element of category is iterated represented by i and apply function Categoryacc on each i
                }
            </div>
        </div>
    )
}
export default RestaurantMenu;