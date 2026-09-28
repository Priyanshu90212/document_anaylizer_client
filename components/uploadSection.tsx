"use client";

import { useDocuments } from "@/hooks/useDocuments";
import { UploadOutlined } from "@ant-design/icons";
import { Alert, Button } from "antd";
import { useEffect, useRef, useState } from "react";
import FullPageLoader from "./loader";
import { useRouter } from "next/navigation";

const Upload = () => {
  const { uploadDocuments, getRecentInfo } = useDocuments();
  const [loader, setLoader] = useState(false);
  const [exist, setExist] = useState(false);
  const [recentData, setRecentData] = useState<any>(null);
  const fileInputRef = useRef<any>(null);
  const router = useRouter();
  function handlechoosefile() {
    fileInputRef.current.click();
  }
  
useEffect(() => {
  const fetchRecentInfo = async () => {
    const data = await getRecentInfo();
    setRecentData(data.data.data);
    console.log(data.data.data)
  };

  fetchRecentInfo();
}, []);

  if (loader) {
    return <FullPageLoader />;
  }
  if (exist) {
    return <Alert />;
  }

  async function handlefilechange(e: React.ChangeEvent<HTMLInputElement>) {
    let file = e.target.files?.[0];
    if (!file) return;
    setLoader(true);

    try {
      const res = await uploadDocuments(file);
      if (res.success) {
        if (res.data.id) {
          router.push(`/document/${res.data.id}`);
        } else {
          if (res.data.exist) {
            setExist(true);
          }
        }
      }
    } catch (err) {
    } finally {
      setLoader(false);
    }
  }
  return (
    <main className="w-[60%] mx-auto mt-8">
      <div className="flex h-72 cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-primary-dark bg-primary-muted/10 transition-all duration-300 hover:border-primary hover:bg-primary-muted/20">
        <h2 className="text-2xl font-semibold text-primary-dark">
          Upload Your File
        </h2>

        <p className="mt-2 max-w-md text-center text-primary">
          Drag and drop your files here, or click the button below to browse
          from your device.
        </p>

        <Button
          className="mt-6 bg-primary-medium! border-primary-medium text-white! hover:text-primary! hover:bg-primary-muted!"
          icon={<UploadOutlined />}
          onClick={handlechoosefile}
        >
          Choose File
        </Button>
        <input
          ref={fileInputRef}
          className="hidden"
          onChange={handlefilechange}
          type="file"
        />
        <p className="mt-4 text-sm text-primary">
          Supported formats: PDF, DOCX, PNG, JPG (Max 10 MB)
        </p>
      </div>

     <div className="mt-5 w-full rounded-xl bg-gray-200/30 p-5">
  <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
    {/* Recent Uploads */}
    <section>
      <div className="mb-4">
        <h2 className="font-semibold text-primary-dark">
          Recent Uploads
        </h2>
        <p className="text-sm text-gray-500">
          Your recently uploaded files
        </p>
      </div>

      <div className="space-y-2">
        {recentData?.getUploadedFiles?.length > 0 ? (
          recentData.getUploadedFiles.map((file: any, id: number) => (
            <div
              key={file.document_id ?? id}
              className="flex items-center justify-between rounded-lg bg-white/60 px-3 py-3 transition hover:bg-white"
            >
              <div className="flex min-w-0 items-center gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  📄
                </div>

                <div className="min-w-0">
                  <p
                    title={file.original_name}
                    className="truncate text-sm font-medium text-gray-700"
                  >
                    {file.original_name}
                  </p>

                </div>
              </div>

              <span className="ml-3 shrink-0 text-xs text-gray-400">
                {new Date(file.created_at).toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  })}
              </span>
            </div>
          ))
        ) : (
          <div className="rounded-lg border border-dashed border-gray-300 px-4 py-8 text-center">
            <p className="text-sm font-medium text-gray-500">
              No recent uploads
            </p>
            <p className="mt-1 text-xs text-gray-400">
              Upload a document to get started.
            </p>
          </div>
        )}
      </div>
    </section>

    {/* Recent Chats */}
    <section>
      <div className="mb-4">
        <h2 className="font-semibold text-primary-dark">
          Recent Chats
        </h2>
        <p className="text-sm text-gray-500">
          Continue your conversations
        </p>
      </div>

      <div className="space-y-2">
        {recentData?.chatData?.length > 0 ? (
          recentData.chatData.map((chat: any, id: number) => {
            const message =
              chat.messages?.length > 20
                ? `${chat.messages.slice(0, 20)}...`
                : chat.messages;
            return (
              <div
                key={id}
                className="flex items-center justify-between rounded-lg bg-white/60 px-3 py-3 transition hover:bg-white"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-sm">
                    💬
                  </div>

                  <div className="min-w-0">
                    <p
                      title={chat.messages}
                      className="truncate text-sm font-medium text-gray-700"
                    >
                      {message}
                    </p>

                    <p
                      title={chat.message_sender}
                      className="mt-0.5 truncate text-xs text-gray-400"
                    >
                      {chat.message_sender}
                    </p>
                  </div>
                </div>

                <span className="ml-3 shrink-0 text-xs text-gray-400">
{new Date(chat.created_at).toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  })}
                </span>
              </div>
            );
          })
        ) : (
          <div className="rounded-lg border border-dashed border-gray-300 px-4 py-8 text-center">
            <p className="text-sm font-medium text-gray-500">
              No recent chats
            </p>
            <p className="mt-1 text-xs text-gray-400">
              Start chatting with one of your documents.
            </p>
          </div>
        )}
      </div>
    </section>
  </div>
</div>
    </main>
  );
};
export default Upload;
