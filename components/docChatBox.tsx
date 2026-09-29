"use client";

import { Input, Tag } from "antd";
import { useEffect, useRef, useState } from "react";
import { BiBrain, BiSolidChat } from "react-icons/bi";
import { BsSend } from "react-icons/bs";
import { useParams } from "next/navigation";
import Message from "./Message";
import { useDocuments } from "@/hooks/useDocuments";

interface MessageType {
  id: string;
  type: "AI_ASSITANT" | "USER";
  message: string;
}

const DocChatBox = () => {
  const { id } = useParams();

  const documentId = id ? String(id) : null;

  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const eventSourceRef = useRef<EventSource | null>(null);

  const [messages, setMessages] = useState<MessageType[]>([]);
  const [input, setInput] = useState("");
  const [mounted, setMounted] = useState(false);

  const [loadingChats, setLoadingChats] = useState(true);
  const [isStreaming, setIsStreaming] = useState(false);

  const { AIDocToChat, getChatsPerId } = useDocuments();

  // ============================================================
  // MOUNT
  // ============================================================

  useEffect(() => {
    setMounted(true);
  }, []);

  // ============================================================
  // FETCH CHATS FROM DATABASE
  // ============================================================
  let fetchChats: () => Promise<void>;
  useEffect(() => {
    if (!documentId) return;

    let cancelled = false;

    fetchChats = async () => {
      try {
        setLoadingChats(true);

        console.log("📥 Fetching chats for document:", documentId);

        const response = await getChatsPerId(documentId);

        if (cancelled) return;

        const chats = response?.data?.data ?? [];

        const formattedMessages: MessageType[] = chats.map(
          (chat: any) => ({
            id: String(chat.id),
            type: chat.message_sender,
            message: chat.messages,
          })
        );

        console.log("📦 DB chats:", formattedMessages);

        setMessages(formattedMessages);
      } catch (error) {
        if (!cancelled) {
          console.error("❌ Failed to fetch chats:", error);
          setMessages([]);
        }
      } finally {
        if (!cancelled) {
          setLoadingChats(false);
        }
      }
    };

    fetchChats();

    return () => {
      cancelled = true;
    };
  }, [documentId]);

  // ============================================================
  // AUTO SCROLL
  // ============================================================

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages, isStreaming]);

  // ============================================================
  // SSE CONNECTION
  // ============================================================

  useEffect(() => {
    if (!documentId) return;

    const url = `${process.env.NEXT_PUBLIC_NEST_API_URL}api/documents/chat/${documentId}/events`;

    console.log("🔌 Connecting SSE:", url);

    const eventSource = new EventSource(url);

    eventSourceRef.current = eventSource;

    // ------------------------------------------------------------
    // SSE CONNECTED
    // ------------------------------------------------------------

    eventSource.onopen = () => {
      console.log("🟢 SSE CONNECTED");
    };

    // ------------------------------------------------------------
    // SSE MESSAGE
    // ------------------------------------------------------------

    eventSource.onmessage = (event) => {
      try {
        console.log("📨 SSE:", event.data);

        const response = JSON.parse(event.data);

        const data = response?.data;

        if (!data) return;

        // ========================================================
        // AI STREAM CHUNK
        // ========================================================

        if (data.event === "chunk-ai-chat") {
          const chunk = data.data ?? "";

          if (!chunk) return;

          setIsStreaming(true);

          setMessages((prev) => {
            const lastMessage = prev[prev.length - 1];

            // ----------------------------------------------------
            // Append chunk to existing AI message
            // ----------------------------------------------------

            if (
              lastMessage &&
              lastMessage.type === "AI_ASSITANT"
            ) {
              return [
                ...prev.slice(0, -1),
                {
                  ...lastMessage,
                  message: lastMessage.message + chunk,
                },
              ];
            }

            // ----------------------------------------------------
            // First AI chunk
            // ----------------------------------------------------

            return [
              ...prev,
              {
                id: crypto.randomUUID(),
                type: "AI_ASSITANT",
                message: chunk,
              },
            ];
          });

          return;
        }

        // ========================================================
        // AI STREAM COMPLETED
        // ========================================================

        if (data.event === "completed-chat") {
          console.log("✅ AI STREAM COMPLETED");

          setIsStreaming(false);

  //           setTimeout(() => {
  //   fetchChats();
  // }, 300);

          /*
           * Do NOT call fetchChats() here.
           *
           * The streamed AI response is already present
           * in local state.
           *
           * Calling fetchChats() immediately can race with
           * the backend database insert/update.
           */

          return;
        }

        // ========================================================
        // AI STREAM ERROR
        // ========================================================

        if (data.event === "error-chat") {
          console.error("❌ AI ERROR:", data.data);

          setIsStreaming(false);

          return;
        }
      } catch (error) {
        console.error(
          "❌ Failed to parse SSE:",
          event.data,
          error
        );
      }
    };

    // ------------------------------------------------------------
    // SSE ERROR
    // ------------------------------------------------------------

    eventSource.onerror = (error) => {
      console.error("❌ SSE ERROR:", error);

      /*
       * Don't immediately destroy the EventSource here.
       *
       * Browser EventSource automatically attempts to reconnect.
       */
    };

    // ------------------------------------------------------------
    // CLEANUP
    // ------------------------------------------------------------

    return () => {
      console.log("🔴 Closing SSE:", documentId);

      eventSource.close();

      if (eventSourceRef.current === eventSource) {
        eventSourceRef.current = null;
      }
    };
  }, [documentId]);

  // ============================================================
  // SEND MESSAGE
  // ============================================================

  const sendMessage = async () => {
    const value = input.trim();

    if (!value) return;

    if (!documentId) return;

    if (isStreaming) return;

    // ============================================================
    // ADD USER MESSAGE IMMEDIATELY
    // ============================================================

    const userMessage: MessageType = {
      id: crypto.randomUUID(),
      type: "USER",
      message: value,
    };

    setMessages((prev) => [
      ...prev,
      userMessage,
    ]);

    // ============================================================
    // CLEAR INPUT
    // ============================================================

    setInput("");

    // ============================================================
    // START LOADING
    // ============================================================

    setIsStreaming(true);

    try {
      console.log("📤 Sending message:", value);

      await AIDocToChat(documentId, value);

      console.log("✅ Message sent");
    } catch (error) {
      console.error(
        "❌ Failed to send message:",
        error
      );

      setIsStreaming(false);
    }
  };

  // ============================================================
  // ENTER KEY
  // ============================================================

  const handleKeyDown = (
    event: React.KeyboardEvent<HTMLInputElement>
  ) => {
    if (event.key === "Enter") {
      event.preventDefault();

      sendMessage();
    }
  };

  // ============================================================
  // PREVENT HYDRATION ISSUE
  // ============================================================

  if (!mounted) {
    return null;
  }

  // ============================================================
  // UI
  // ============================================================

  return (
    <div className="m-5 flex h-[600px] flex-col overflow-hidden rounded-md border border-primary">

      {/* ====================================================== */}
      {/* HEADER */}
      {/* ====================================================== */}

      <header className="flex h-12 shrink-0 items-center justify-between bg-primary px-5 text-white">
        <div className="flex items-center gap-2">
          <Tag color="blue">
            AI
          </Tag>

          <span className="font-mono">
            Chat to Document
          </span>
        </div>

        <BiSolidChat size={22} />
      </header>

      {/* ====================================================== */}
      {/* BODY */}
      {/* ====================================================== */}

      <main className="flex min-h-0 flex-1 flex-col">

        {/* ==================================================== */}
        {/* MESSAGES */}
        {/* ==================================================== */}

        <section className="min-h-0 flex-1 overflow-y-auto">

          {/* ================================================== */}
          {/* LOADING DATABASE CHATS */}
          {/* ================================================== */}

          {loadingChats ? (
            <div className="flex h-full items-center justify-center">
              <div className="flex flex-col items-center gap-2 text-gray-500">

                <BiBrain
                  size={42}
                  className="animate-pulse text-primary"
                />

                <p>
                  Loading chats...
                </p>

              </div>
            </div>

          ) : messages.length === 0 ? (

            /* ================================================= */
            /* NO CHATS */
            /* ================================================= */

            <div className="flex h-full items-center justify-center">
              <div className="flex flex-col items-center gap-2 text-gray-500">

                <BiBrain
                  size={42}
                  className="text-primary"
                />

                <p>
                  No Chats Available.
                </p>

              </div>
            </div>

          ) : (

            /* ================================================= */
            /* CHAT MESSAGES */
            /* ================================================= */

            <div className="flex flex-col gap-3 p-3">

              {messages.map((item) => (
                <Message
                  key={item.id}
                  type={item.type}
                  message={item.message}
                />
              ))}

              {/* ============================================= */}
              {/* AI STREAMING LOADER */}
              {/* ============================================= */}

              {isStreaming && (
                <div className="flex items-center gap-2 px-2 py-2 text-sm text-gray-500">

                  <div className="flex gap-1">

                    <span className="h-2 w-2 animate-bounce rounded-full bg-primary" />

                    <span className="h-2 w-2 animate-bounce rounded-full bg-primary [animation-delay:150ms]" />

                    <span className="h-2 w-2 animate-bounce rounded-full bg-primary [animation-delay:300ms]" />

                  </div>

                  <span>
                    AI is thinking...
                  </span>

                </div>
              )}

              <div ref={messagesEndRef} />

            </div>
          )}

        </section>

        {/* ==================================================== */}
        {/* INPUT */}
        {/* ==================================================== */}

        <footer className="shrink-0 border-t border-primary-muted p-2">

          <Input
            size="large"
            value={input}
            disabled={isStreaming}
            onChange={(event) => {
              setInput(event.target.value);
            }}
            onKeyDown={handleKeyDown}
            placeholder={
              isStreaming
                ? "AI is responding..."
                : "Send a message and talk directly to the document"
            }
            suffix={
              <BsSend
                onClick={sendMessage}
                className={`transition ${
                  isStreaming || !input.trim()
                    ? "cursor-not-allowed opacity-40"
                    : "cursor-pointer text-primary hover:scale-110"
                }`}
              />
            }
          />

        </footer>

      </main>
    </div>
  );
};

export default DocChatBox;