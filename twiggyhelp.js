import { useState } from "react"

const helpData = [
  {
    title: "Partner Onboarding",
    content:"Epsoms story begins long before grandstands and starting gates, when the land itself was the main character. The chalk hills of the North Downs rose slowly from ancient seas..."
  },
  {
    title: "Legal",
    content:"Years ago, warm seas covered the land where the town now stands, depositing layers of chalk that would later rise into the North Downs..."
  },
  {
    title: "FAQ'S",
    content:"The FAQ section of an online food ordering website serves as a quick help guide for users by answering common questions..."
  },
  {
    title: "IRCTC FAQ",
    content:"The Arctic FAQ section is designed to answer the most common questions about the Arctic region..."
  }
]
const Help = () => {
  const [activeItem, setActiveItem] = useState(helpData[0])

  return (
    <div className="bg-cyan-700 min-h-screen">
      <div>
        <h1 className="text-white text-3xl font-medium pl-13 pt-15">Help & Support</h1>
        <h3 className="text-white font-light pl-13">Let's take a step ahead and help you better.</h3>
      </div>
      <div className="bg-white ml-7 mt-7 flex">
        {/* Sidebar */}
        <div className="bg-gray-100 w-70 h-100 m-15">
          <ul>
            {helpData.map((item) => (
              <li key={item.title} className="text-center pt-6">
                <button
                  onClick={() => setActiveItem(item)}
                  className={`w-full py-2 transition-all duration-200
                    ${
                      activeItem.title === item.title
                        ? "bg-cyan-700 text-white font-semibold"
                        : "hover:bg-gray-200 cursor-pointer"
                    }`}>{item.title}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Main Content */}
        <div className="mt-20 w-190">
          <h1 className="text-2xl font-semibold py-5 m-2">{activeItem.title}</h1>
          <p className="text-gray-500 leading-relaxed">{activeItem.content}</p>
        </div>
      </div>
    </div>
  )
}

export default Help
