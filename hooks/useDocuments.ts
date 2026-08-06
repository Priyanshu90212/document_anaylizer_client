'use client';
import { useState } from "react"

interface DocumentHookProps {
    summaryPoints: null | string[] | any,
    chats: null | Object | Object[] | any,
    uploadDocuments: (file: Blob | any | null) => any | void,
    sendChat: (documentId: string, message: string) => any | void,
    getSummaryPoints: (documentId: string) =>  any | void
}

export const useDocuments = (): DocumentHookProps => {
    const [summaryPoints, setSummaryPoints] = useState(null);
    const [chats, setChats] = useState(null);
    async function uploadDocuments(file: Blob){
        try {
           const formdata = new FormData();
        formdata.append("file", file);

        const response = await fetch(`${process.env.NEXT_PUBLIC_NEST_API_URL}api/documents`, {
            method: "POST",
            body: formdata
        })
        const data = await response.json();
        console.log(data)
        return data

        } catch (error) {
            return error;
        }
        
    }
    function getSummaryPoints(documentId: string)  {

    }
    async function sendChat(documentId: string, message: string) {

    }


    return {
       summaryPoints,
       chats,
       uploadDocuments,
       getSummaryPoints,
       sendChat
    }
}