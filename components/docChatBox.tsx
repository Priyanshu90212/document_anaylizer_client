import { Tag } from "antd"
import { BiBrain, BiSolidChat } from "react-icons/bi"

const DocChatBox = () => {
  return (
    <div className="m-5">
         <section className="flex bg-primary h-12 w-full px-5 text-white justify-between items-center rounded-t-md">
            <div>
             <Tag className="">AI</Tag> <span style={{fontFamily: "monospace"}}>Chat to Document</span>
            </div>
             <BiSolidChat/>
         </section>
         <main>
          
         </main>
         <BiBrain/>
    </div>
  )
}

export default DocChatBox