import React from "react";
import clsx from "clsx";

interface MessageProps {
  type: "AI_ASSITANT" | "USER";
  message: string;
}

const Message = ({ type, message }: MessageProps) => {
  const isAI = type === "AI_ASSITANT";

  return (
    <div className={clsx("flex w-full mb-4", isAI ? "justify-start" : "justify-end")}>
      <div
        className={clsx(
          "max-w-[75%] rounded-2xl px-4 py-3 shadow-sm whitespace-pre-wrap break-words transition-all",
          isAI
            ? "bg-muted text-foreground rounded-bl-sm"
            : "bg-primary text-primary-foreground rounded-br-sm text-white"
        )}
      >
        {message}
      </div>
    </div>
  );
};

export default Message;