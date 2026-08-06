// @ts-nocheck
"use client";

import { useEffect, useMemo, useState } from "react";
import { Document, Page, pdfjs } from "react-pdf";
import mammoth from "mammoth";
import * as XLSX from "xlsx";
import Papa from "papaparse";

pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  "pdfjs-dist/build/pdf.worker.min.mjs",
  import.meta.url
).toString();

type PreviewFile =
  | File
  | {
      originalname: string;
      mimetype: string;
      buffer: {
        type: "Buffer";
        data: number[];
      };
    };

export default function FilePreviewer({
  file,
}: {
  file: PreviewFile | null;
}) {
  const [text, setText] = useState("");
  const [table, setTable] = useState<any[][]>([]);
  const [numPages, setNumPages] = useState(0);

  const isBrowserFile = file instanceof File;

  const fileName = useMemo(() => {
    if (!file) return "";

    return isBrowserFile ? file.name : file.originalname;
  }, [file]);

  const extension = useMemo(() => {
    return fileName.split(".").pop()?.toLowerCase() || "";
  }, [fileName]);

  const arrayBuffer = useMemo(async () => {
    if (!file) return null;

    if (isBrowserFile) {
      return await file.arrayBuffer();
    }

    return new Uint8Array(file.buffer.data).buffer;
  }, [file]);

  useEffect(() => {
    if (!file) return;

    async function load() {
      setText("");
      setTable([]);

      if (extension === "txt") {
        if (isBrowserFile) {
          setText(await file.text());
        } else {
          const decoder = new TextDecoder();
          setText(decoder.decode(new Uint8Array(file.buffer.data)));
        }
      }

      if (extension === "csv") {
        let csv = "";

        if (isBrowserFile) {
          csv = await file.text();
        } else {
          csv = new TextDecoder().decode(new Uint8Array(file.buffer.data));
        }

        const result = Papa.parse(csv);
        setTable(result.data as any);
      }

      if (extension === "xlsx") {
        const workbook = XLSX.read(await arrayBuffer, {
          type: "array",
        });

        const sheet = workbook.Sheets[workbook.SheetNames[0]];

        setTable(
          XLSX.utils.sheet_to_json(sheet, {
            header: 1,
          }) as any
        );
      }

      if (extension === "docx") {
        const result = await mammoth.extractRawText({
          arrayBuffer: await arrayBuffer,
        });

        setText(result.value);
      }
    }

    load();
  }, [file]);

  if (!file) return null;

const pdfSource = useMemo(() => {
  if (!file) return null;

  if (file instanceof File) {
    return file;
  }

  return {
    data: new Uint8Array(file.buffer.data),
  };
}, [file]);

  switch (extension) {
    case "pdf":
      return (
        <Document
          file={pdfSource}
          onLoadSuccess={({ numPages }) => setNumPages(numPages)}
        >
          {Array.from({ length: numPages }, (_, i) => (
            <Page key={i} pageNumber={i + 1} />
          ))}
        </Document>
      );

    case "txt":
    case "docx":
      return (
        <pre
          style={{
            whiteSpace: "pre-wrap",
            padding: 20,
          }}
        >
          {text}
        </pre>
      );

    case "csv":
    case "xlsx":
      return (
        <table cellPadding={8}>
          <tbody>
            {table.map((row, i) => (
              <tr key={i}>
                {row.map((cell, j) => (
                  <td key={j}>{String(cell)}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      );

    default:
      return <div>Preview not supported.</div>;
  }
}