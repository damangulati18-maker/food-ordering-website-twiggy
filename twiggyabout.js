const About=()=>{
    return(
        <div>
            <div id="heading only">
                <h1 className="text-center mt-15 text-5xl font-extrabold underline text-gray-700">TWIGGY STORY</h1>
            </div>
            <div id="story">
                <p className="text-center m-6 text-gray-500 font-medium p-7 ">Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.</p>
            </div>
            <div id="founder">
                <h1 className="text-center mt-15 text-5xl font-extrabold underline text-gray-700">TWIGGY FOUNDERS</h1>
                <div id="card" className="flex justify-center mt-10 p-7">
                    <div className="flex flex-col bg-gray-100 w-80 m-4 p-5 items-center">
                        <img className="h-52 w-52 mt-7 rounded-2xl" src="https://i.pinimg.com/736x/2c/47/d5/2c47d5dd5b532f83bb55c4cd6f5bd1ef.jpg"/>
                        <p className="font-medium font-serif text-center text-xl mt-7 mb-4">Mr.ABC </p>
                        <p className="font-medium font-serif text-center ">ABC graduated from university and .....</p>
                    </div>
                    <div className="flex flex-col bg-gray-100 w-80 m-4 p-5 items-center">
                        <img className="h-52 w-52 mt-7 rounded-2xl" src="https://i.pinimg.com/736x/2c/47/d5/2c47d5dd5b532f83bb55c4cd6f5bd1ef.jpg"/>
                        <p className="font-medium font-serif text-center text-xl mt-7 mb-4">Mr.XYZ </p>
                        <p className="font-medium font-serif text-center ">XYZ graduated from university and .....</p>
                    </div>
                    <div className="flex flex-col bg-gray-100 w-80 m-4 p-5 items-center">
                        <img className="h-52 w-52 mt-7 rounded-2xl" src="https://i.pinimg.com/736x/2c/47/d5/2c47d5dd5b532f83bb55c4cd6f5bd1ef.jpg"/>
                        <p className="font-medium font-serif text-center text-xl mt-7 mb-4">Mr.MNP </p>
                        <p className="font-medium font-serif text-center ">MNP graduated from university and .....</p>
                    </div>
                </div>
            </div>
            <div id="blog" className="mb-15">
                <h1 className="text-center mt-15 text-5xl font-extrabold underline mb-20 text-gray-700">TWIGGY NEWS</h1>
                <div id="news-cards" className="flex flex-row justify-center">
                    <div className="m-4 border rounded-2xl border-gray-400 w-100 items-center ">
                        <img className="m-4 w-90 rounded-2xl" src="https://cdn.pixabay.com/photo/2017/06/26/19/03/news-2444778_1280.jpg"/>
                        <p className="text-black m-4 font-sans font-normal">There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomised words which don't look even slightly believable. If you are going to use a passage of Lorem Ipsum, you need to be sure.....</p>
                        <button className="bg-orange-100 rounded-2xl p-3 text-orange-400 m-4 hover:cursor-pointer font-medium ">Read More</button>
                    </div>
                    <div className="m-4 border rounded-2xl border-gray-400 w-100 items-center ">
                        <img className="m-4 w-90 rounded-2xl" src="https://cdn.pixabay.com/photo/2017/06/26/19/03/news-2444778_1280.jpg"/>
                        <p className="text-black m-4 font-sans font-normal">There are many variations of passages of Lorem Ipsum available, but the majority have sufhandful of model sentence structures, to generate Lorem Ipsum which looks reasonable. The generated Lorem Ipsum is therefore always......</p>
                        <button className="bg-orange-100 rounded-2xl p-3 text-orange-400 m-4 hover:cursor-pointer font-medium ">Read More</button>
                    </div>
                    <div className="m-4 border rounded-2xl border-gray-400 w-100 items-center ">
                        <img className="m-4 w-90 rounded-2xl" src="https://cdn.pixabay.com/photo/2017/06/26/19/03/news-2444778_1280.jpg"/>
                        <p className="text-black m-4 font-sans font-normal">There are many variations of passages of Lorem Ipsum available, but this is not generated with the help of because and always the greatness and if else lorem and ipsem all that no sense lorem ipsem etc and very much again and again etc.....</p>
                        <button className="bg-orange-100 rounded-2xl p-3 text-orange-400 m-4 hover:cursor-pointer font-medium ">Read More</button>
                    </div>
                </div>
            </div>
            <div id="journey">
                <div>
                    <h1 className="text-center mt-15 text-5xl font-extrabold underline mb-7 text-gray-700" >TWIGGY JOURNEY</h1>
                    <div>
                        <img className="hover:cursor-pointer" src="https://cdn.sanity.io/images/kq5iz0cu/production/6240a8ccf2bfbda1cc3f34b58fca6ed6e8aea9f2-1152x569.png?w=1152&h=569&auto=format"/>
                    </div>
                </div>
            </div>
            <div className="bg-gray-100 h-100" id="last-gray-container">
                <div className="flex">
                   <div className="flex flex-col pl-5">
                        <img className="w-30 h-35"src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQUCIXB7HgsGHPLbgLzCEIOLCH-c9F78GIETg&s"/>
                        <p className="text-gray-400 font-medium font-sans absolute left-4 top-673">©202X Twiggy Limited</p>
                   </div>
                    <h3 className="font-extrabold text-3xl text-orange-500 items-center mt-11 ">Twiggy</h3>
                    <p className="text-xl font-semibold font-serif relative left-50 p-4 m-4">Available in:</p>
                    <ul className="relative left-11 top-17 font-sans font-normal text-gray-400 ">
                        <li className="py-2">City1</li>
                        <li className="py-2">City2</li>
                        <li className="py-2">City3</li>
                        <li className="py-2">City4</li>
                        <li className="py-2">City5</li>
                        <li className="py-2">City6</li>
                        <li className="border border-gray-500 rounded-2xl py-4 w-35 pl-2">XX Cities</li>
                    </ul>
                    <p className="text-xl font-semibold font-serif relative left-36 p-4 m-4">Legal:</p>
                    <ul className="relative left-12 top-17 font-sans font-normal text-gray-400 hover:cursor-pointer">
                        <li className="py-2">Terms & Conditions</li>
                        <li className="py-2">Cookie Policy</li>
                        <li className="py-2">Privacy Policy</li>
                    </ul>
                     <p className="text-xl font-semibold font-serif relative left-30 p-4 m-4">Partner:</p>
                     <ul className="relative left-1 top-17 font-sans font-normal text-gray-400 hover:cursor-pointer">
                        <li className="py-2">Get your business listed</li>
                        <li className="py-2">Become a rider</li>
                        <li className="py-2">Buy Shares</li>
                        <li className="py-2">Help with feedback</li>
                     </ul>
                </div>
            </div> 
        </div>
    )
}
export default About;