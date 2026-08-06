"use client";

import { useDocuments } from "@/hooks/useDocuments";
import { UploadOutlined } from "@ant-design/icons";
import { Alert, Button } from "antd";
import { useRef, useState } from "react";
import FullPageLoader from "./loader";
import { useRouter } from "next/navigation";

const Upload = () => {
  const { uploadDocuments } = useDocuments();
  const [loader, setLoader] = useState(false);
  const [exist, setExist] = useState(false);
  const fileInputRef = useRef<any>(null);
  
  const router = useRouter();
  function handlechoosefile() {
    fileInputRef.current.click();
  }
  if (loader) {
    return <FullPageLoader />;
  }
  if (exist) {
     return <Alert />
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
        }else {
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
          onClick={handlechoosefile}>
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
    </main>
  );
};
export default Upload;
