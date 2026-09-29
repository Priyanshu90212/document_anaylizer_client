"use client";

import dynamic from "next/dynamic";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { useEffect, useRef, useState } from "react";
import { useParams } from "next/navigation";

import { useDocuments } from "@/hooks/useDocuments";

const FilePreviewer = dynamic(
  () => import("@/components/FilePreviewer"),
  {
    ssr: false,
  }
);

const SummaryPoints = () => {
  const { id } = useParams();
  const documentId = id ? String(id) : null;

  const { getSummaryPoints } = useDocuments();

  const eventSourceRef = useRef<EventSource | null>(null);

  const [response, setResponse] = useState("");
  const [loading, setLoading] = useState(true);
  const [mounted, setMounted] = useState(false);

  // ============================================================
  // MOUNT
  // ============================================================

  useEffect(() => {
    setMounted(true);
  }, []);

  // ============================================================
  // FETCH SUMMARY FROM DATABASE
  // ============================================================

  useEffect(() => {
    if (!documentId) return;

    let cancelled = false;

    const fetchSummary = async () => {
      try {
        setLoading(true);

        const summary = await getSummaryPoints(documentId);
        if (cancelled) return;

        setResponse(summary ?? "");
      } catch (error) {
        if (!cancelled) {
          console.error(
            "❌ Failed to fetch summary:",
            error
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    fetchSummary();

    return () => {
      cancelled = true;
    };
  }, [documentId]);

  // ============================================================
  // SUMMARY STREAM
  // ============================================================

  useEffect(() => {
    if (!documentId) return;

    const url = `${process.env.NEXT_PUBLIC_NEST_API_URL}api/documents/summary/${documentId}/events`;

    console.log("🔌 Connecting summary SSE:", url);

    const eventSource = new EventSource(url);

    eventSourceRef.current = eventSource;

    // ------------------------------------------------------------
    // CONNECTED
    // ------------------------------------------------------------

    eventSource.onopen = () => {
      console.log("🟢 Summary SSE connected");
    };

    // ------------------------------------------------------------
    // MESSAGE
    // ------------------------------------------------------------

    eventSource.onmessage = (event) => {
      try {
        const responseData = JSON.parse(event.data);

        const data = responseData?.data;

        if (!data) return;

        // ========================================================
        // STREAM CHUNK
        // ========================================================

        if (data.event === "chunk") {
          const chunk = data.chunk ?? "";

          if (!chunk) return;

          setLoading(false);

          setResponse((previous) => {
            return previous + chunk;
          });

          return;
        }

        // ========================================================
        // STREAM COMPLETED
        // ========================================================

        if (data.event === "completed") {
          console.log("✅ Summary generation completed");

          setLoading(false);

          eventSource.close();

          if (eventSourceRef.current === eventSource) {
            eventSourceRef.current = null;
          }

          return;
        }

        // ========================================================
        // STREAM ERROR
        // ========================================================

        if (data.event === "error") {
          console.error(
            "❌ Summary stream error:",
            data.data
          );

          setLoading(false);

          eventSource.close();

          return;
        }
      } catch (error) {
        console.error(
          "❌ Failed to parse summary SSE:",
          event.data,
          error
        );
      }
    };

    // ------------------------------------------------------------
    // SSE ERROR
    // ------------------------------------------------------------

    eventSource.onerror = (error) => {
      console.error(
        "❌ Summary SSE error:",
        error
      );

      /*
       * Your previous implementation called fetchSummary()
       * here. Keeping the DB as the fallback makes sense:
       *
       * SSE fails → get the latest persisted summary.
       */

      const fetchLatestSummary = async () => {
        try {
          const summary = await getSummaryPoints(documentId);

          setResponse(summary ?? "");
          setLoading(false);
        } catch (error) {
          console.error(
            "❌ Failed to recover summary:",
            error
          );

          setLoading(false);
        }
      };

      fetchLatestSummary();

      eventSource.close();

      if (eventSourceRef.current === eventSource) {
        eventSourceRef.current = null;
      }
    };

    // ------------------------------------------------------------
    // CLEANUP
    // ------------------------------------------------------------

    return () => {
      console.log(
        "🔴 Closing summary SSE:",
        documentId
      );

      eventSource.close();

      if (eventSourceRef.current === eventSource) {
        eventSourceRef.current = null;
      }
    };
  }, [documentId]);

  // ============================================================
  // HYDRATION
  // ============================================================

  if (!mounted) {
    return null;
  }

  // ============================================================
  // UI
  // ============================================================

  return (
    <div>
      <div className="mb-6 pt-3">
        <h2 className="flex flex-wrap items-center gap-2 text-2xl font-semibold text-black">
          Summary Points of

          <span className="rounded-lg bg-primary-muted px-3 py-1 text-primary-dark">
            Document
          </span>
        </h2>

        <div className="mt-2">
          <span className="inline-flex items-center rounded-full border border-primary-muted bg-primary/10 px-3 py-1 text-xs font-mono tracking-wider text-primary-dark">
            {documentId ?? "DOC-7K9P2XQF"}
          </span>
        </div>
      </div>

      <div className="max-h-[500px]! overflow-y-auto rounded-2xl border border-gray-200 bg-white/70 p-6 shadow-sm backdrop-blur-xl">
        <div className="prose prose-neutral dark:prose-invert max-w-none">
          <ReactMarkdown
            remarkPlugins={[remarkGfm]}
            components={{
              h1: ({ children }) => (
                <h1 className="mb-6 border-b pb-2 text-3xl font-bold">
                  {children}
                </h1>
              ),

              h2: ({ children }) => (
                <h2 className="mt-8 mb-3 text-2xl font-semibold">
                  {children}
                </h2>
              ),

              p: ({ children }) => (
                <p className="mb-4 leading-7 text-gray-700 dark:text-gray-300">
                  {children}
                </p>
              ),

              ul: ({ children }) => (
                <ul className="list-disc space-y-2 pl-6">
                  {children}
                </ul>
              ),

              li: ({ children }) => (
                <li className="leading-7">
                  {children}
                </li>
              ),

              table: ({ children }) => (
                <div className="my-4 overflow-x-auto">
                  <table className="w-full border border-gray-300">
                    {children}
                  </table>
                </div>
              ),

              th: ({ children }) => (
                <th className="border bg-gray-100 px-4 py-2">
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

        {/* ====================================================== */}
        {/* LOADING / STREAMING INDICATOR */}
        {/* ====================================================== */}

        {loading && (
          <div className="ml-2 inline-flex items-center gap-1">
            <span className="h-2 w-2 animate-bounce rounded-full bg-gray-500" />

            <span className="h-2 w-2 animate-bounce rounded-full bg-gray-500 [animation-delay:150ms]" />

            <span className="h-2 w-2 animate-bounce rounded-full bg-gray-500 [animation-delay:300ms]" />
          </div>
        )}
      </div>
    </div>
  );
};

export default SummaryPoints;