import { Button, Modal } from "antd";
import { BiCheckCircle } from "react-icons/bi";
import { BsCheckCircle } from "react-icons/bs";
import dynamic from "next/dynamic";
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm';

const FilePreviewer = dynamic(() => import("@/components/FilePreviewer"), {
  ssr: false,
});
import { useEffect, useState } from "react";
import { useDocuments } from "@/hooks/useDocuments";
import { useParams } from "next/navigation";




// const summaryPoints = [
//   "AI-powered interview analysis.",
//   "Identifies strengths and weaknesses.",
//   "Provides actionable improvement tips.",
//   "Tracks communication and confidence.",
//   "Generates an overall performance score.",
// ];

const SummaryPoints = () => {
    const [progress, setProgress] = useState(0);
  const [message, setMessage] = useState("");
  const {id} = useParams();
  const [response, setResponse] = useState("");

  const [loading, setLoading] = useState(true);
const [started, setStarted] = useState(false);
  
  const [mounted, setMounted] = useState(false);
  const {summaryPoints, getSummaryPoints} = useDocuments(); 

  useEffect(() => {
    setMounted(true);

  }, []);
   useEffect(() => {
  const eventSource = new EventSource(
    `http://localhost:4000/api/documents/${id}/events`
  );

  eventSource.onopen = () => {
    console.log("✅ Connected");
  };

  eventSource.onmessage = (event) => {
       const data = JSON.parse(event.data);
   
    if (data.data.event === "chunk") {
      if (!started) {
    setStarted(true);
    setLoading(false);
}
      setResponse(prev => prev + data.data.chunk);
      console.log("response", response, "response");
    }


    if (data.data.event === "completed") {
      eventSource.close();
    }
  };

  eventSource.onerror = (error) => {
    console.log("Error:", error);
  };

  return () => {
    eventSource.close();
  };
}, []);
  if (!mounted) return null;
  return (
    <>
      <div className="">
        <div className="flex justify-end items-end m-4">
          {/* <Button
            className="
    relative overflow-hidden
    bg-linear-to-r! from-primary! via-primary-medium! to-primary-dark! text-white! font-semibold! px-6 py-2.5! rounded-xl! shadow-lg! hover:shadow-2xl! hover:scale-105! active:scale-95! transition-all! duration-300!
    before:absolute! before:top-0! before:-left-1/2! before:h-full! before:w-1/3! before:rotate-12! before:bg-white/20! before:blur-md! before:animate-[shine_2.5s_linear_infinite]!
  "
          >
            ✨ AI Formatizer
          </Button> */}
        </div>
        <div>
          <div className="mb-6 pt-3">
            <h2 className="text-2xl font-semibold text-black flex flex-wrap items-center gap-2">
              Summary Points of
              <span className="rounded-lg bg-primary-muted px-3 py-1 text-primary-dark">
                Document
              </span>
            </h2>

            <div className="mt-2">
              <span className="inline-flex items-center rounded-full border border-primary-muted bg-primary/10 px-3 py-1 text-xs font-mono tracking-wider text-primary-dark">
                {id ?? "DOC-7K9P2XQF"}
              </span>
            </div>
          </div>

          <div className="max-h-[500px]! overflow-y-auto  overflow-auto rounded-2xl border border-gray-200 bg-white/70 backdrop-blur-xl p-6 shadow-sm">
        <div className="prose prose-neutral dark:prose-invert max-w-none">
 <ReactMarkdown
  remarkPlugins={[remarkGfm]}
  components={{
    h1: ({ children }) => (
      <h1 className="text-3xl font-bold mb-6 border-b pb-2">
        {children}
      </h1>
    ),
    h2: ({ children }) => (
      <h2 className="text-2xl font-semibold mt-8 mb-3">
        {children}
      </h2>
    ),
    p: ({ children }) => (
      <p className="leading-7 mb-4 text-gray-700 dark:text-gray-300">
        {children}
      </p>
    ),
    ul: ({ children }) => (
      <ul className="list-disc pl-6 space-y-2">
        {children}
      </ul>
    ),
    li: ({ children }) => (
      <li className="leading-7">
        {children}
      </li>
    ),
    table: ({ children }) => (
      <div className="overflow-x-auto my-4">
        <table className="w-full border border-gray-300">
          {children}
        </table>
      </div>
    ),
    th: ({ children }) => (
      <th className="border px-4 py-2 bg-gray-100">
        {children}
      </th>
    ),
    td: ({ children }) => (
      <td className="border px-4 py-2">
        {children}
      </td>
    ),
  }}
>
  {response}
</ReactMarkdown>
</div>
{loading && (
  <div className="inline-flex items-center gap-1 ml-2">
  <span className="w-2 h-2 rounded-full bg-gray-500 animate-bounce"></span>
  <span className="w-2 h-2 rounded-full bg-gray-500 animate-bounce [animation-delay:150ms]"></span>
  <span className="w-2 h-2 rounded-full bg-gray-500 animate-bounce [animation-delay:300ms]"></span>
</div>
)}
          </div>
        </div>
      </div>

      {/* <Modal open={true} title="Document Format" width={850} okText="Generate Using AI" okButtonProps={{ style: { background: "#0f0e47" } }}>
        <FilePreviewer file={
            {
            originalname: "PriyanshuDhawan_Resume (2).csv",
            mimetype: "text/plain",
            buffer: {
                type: "Buffer",
                data: [  110,97,109,101,44,97,103,101,10,
    74,111,104,110,44,50,53,10,
    74,97,110,101,44,51,48]
            }}} />
      </Modal> */}
    </>
  );
};

export default SummaryPoints;
