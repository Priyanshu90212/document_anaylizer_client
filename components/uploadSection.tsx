'use client';

import { UploadOutlined } from "@ant-design/icons";
import { Button } from "antd";

const Upload = () => {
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
          type="primary"
          className="mt-6 bg-primary-medium border-primary-medium hover:!bg-primary-dark"
          icon={<UploadOutlined />}
        >
          Choose File
        </Button>

        <p className="mt-4 text-sm text-primary">
          Supported formats: PDF, DOCX, PNG, JPG (Max 10 MB)
        </p>
      </div>
    </main>
  );
};
export default Upload;