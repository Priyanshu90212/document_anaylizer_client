"use client";
import { notification } from "antd";
import { useState } from "react";

interface DocumentHookProps {
  summaryPoints: null | string[] | any;
  chats: null | Object | Object[] | any;
  uploadDocuments: (file: Blob | any | null) => any | void;
  getSummaryPoints: (documentId: string) => any | void;
  AIDocToChat: (documentId: string, message: string) => void,
  getChatsPerId: (documentId: string) => any,
  getRecentInfo: () => any
}

export const useDocuments = (): DocumentHookProps => {
  const [summaryPoints, setSummaryPoints] = useState(null);
  const [chats, setChats] = useState(null);
  async function uploadDocuments(file: Blob) {
    try {
      const formdata = new FormData();
      formdata.append("file", file);

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_NEST_API_URL}api/documents`,
        {
          method: "POST",
          body: formdata,
        },
      );
      const data = await response.json();
      if (data.data.exist) {
        notification.error({
          title: "Record Already Exists",
          description: data.data.message,
          placement: "topRight",
          duration: 2.5,
        });
        return;
      }
      notification.success({title: "File Uploaded Successfully", duration: 2.5});
      return data;
    } catch (error) {
      notification.error({title: "Invalid", description: "Unable to Upload File. Please Try agian later", duration: 2.5});
      return error;
    }
  }

  async function AIDocToChat(documentId: string, message: string) {
   const queryParams = new URLSearchParams();
   queryParams.set("documentId", documentId);

   const res = await fetch(
   `${process.env.NEXT_PUBLIC_NEST_API_URL}api/documents/chat_ai?${queryParams.toString()}`, {
       method: 'POST',
       headers: {
    'Content-Type': 'application/json',
  },
       body: JSON.stringify({
         message: message
       })
   });
   
   const data = await res.json();
   if (data.data) {
        
   }

  }

  async function getSummaryPoints(documentId: string) {
    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_NEST_API_URL}api/documents/get-summary/${documentId}`,
        {
          method: "POST",
        },
      );
      const data = await res.json();
      console.log(data?.data?.data[0]?.summary_points, "summary points in function");
      return data?.data?.data[0]?.summary_points as any;
    } catch (error: any) {
      throw new Error(error.message);
    }
  }
 
  async function getChatsPerId(documentId: string) {
     try {
        const res = await fetch(
        `${process.env.NEXT_PUBLIC_NEST_API_URL}api/documents/document-chats/${documentId}`
      );
      const data = await res.json();
      return data
     } catch (error: any) {
        throw new Error(error)
     }
  }

  async function getRecentInfo() {
      try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_NEST_API_URL}api/documents/get-recent-info`);
        const data = await res.json();

        return data;
      } catch (error: any) {
         throw new Error(error.message);
      }
  }

  return {
    summaryPoints,
    chats,
    uploadDocuments,
    getSummaryPoints,
    AIDocToChat,
    getChatsPerId,
    getRecentInfo
  };
};
