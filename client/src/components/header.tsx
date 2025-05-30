import Image from "next/image";
import { Button } from "./ui/button";

const Header = () => {
  return (
    <div className="w-full p-4 px-5 border-b-2 flex justify-between items-center">
      <div className="flex space-x-3">
        <Image
          src={"/chatbot.png"}
          alt="chat"
          height={45}
          width={45}
          className=" rounded-xl bg-amber-50"
        />
        <div>
          <h1 className="text-lg font-semibold">AI Agent ✨</h1>
          <p className="text-sm">
            Integrates chain-of-thought reasoning with action calls to tools
          </p>
        </div>
      </div>
      <div className="flex gap-2 items-center pt-2">
        <Button variant="secondary">New Chat</Button>
      </div>
    </div>
  );
};

export default Header;
