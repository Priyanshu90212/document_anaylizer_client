import { Input, Tag } from "antd";
import { BiBrain, BiSolidChat } from "react-icons/bi";
import { BsSend } from "react-icons/bs";

const DocChatBox = () => {
  return (
    <div className="m-5 flex h-[600px] flex-col rounded-md border border-primary overflow-hidden">
      {/* Header */}
      <header className="flex h-12 items-center justify-between bg-primary px-5 text-white">
        <div className="flex items-center gap-2">
          <Tag color="blue">AI</Tag>
          <span className="font-mono">Chat to Document</span>
        </div>

        <BiSolidChat size={22} />
      </header>

      {/* Body */}
      <main className="flex flex-1 flex-col">
        {/* Chat Area */}
        <section className="flex flex-1 items-center justify-center">
          <div className="flex flex-col items-center gap-2 text-gray-500">
            <BiBrain size={42} className="text-primary" />
            <p>No Chats Available.</p>
          </div>
        </section>

        {/* Input */}
        <footer className="border-t border-primary-muted p-2">
          <Input
            size="large"
            placeholder="Send a message and talk directly to the document"
            suffix={
              <BsSend className="cursor-pointer text-primary hover:scale-110 transition" />
            }
          />
        </footer>
      </main>
    </div>
  );
};

export default DocChatBox;