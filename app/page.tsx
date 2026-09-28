"use client";

import { ArrowRightOutlined, FileSearchOutlined } from "@ant-design/icons";
import { Button } from "antd";
import Upload from "@/components/uploadSection";

const Home = () => {
  return (
    <main className="min-h-screen bg-primary">
      {/* ================================================== */}
      {/* HERO */}
      {/* ================================================== */}

      <section className="relative overflow-hidden px-6 pb-16 pt-20">
        {/* Background decoration */}
        <div className="pointer-events-none absolute left-1/2 top-0 h-[500px] w-[700px] -translate-x-1/2 rounded-full bg-white/5 blur-3xl" />

        <div className="relative mx-auto max-w-5xl text-center text-white">
          {/* Badge */}
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm backdrop-blur">
            <FileSearchOutlined />

            <span>AI-Powered Document Intelligence</span>
          </div>

          {/* Heading */}
          <h1 className="mx-auto max-w-4xl text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
            Understand Your Documents
            <span className="block text-primary-muted">
              Smarter with AI
            </span>
          </h1>

          {/* Description */}
          <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-white/70 sm:text-lg">
            Upload your documents and let AI analyze, summarize, and
            answer questions about them in seconds.
          </p>

          {/* CTA */}
          <div className="mt-8 flex justify-center">
            {/* <Button
              size="large"
              className="flex items-center gap-2 border-0! bg-white! px-7! font-semibold! text-primary! shadow-lg transition hover:scale-105!"
              onClick={() => {
                document
                  .getElementById("upload-section")
                  ?.scrollIntoView({
                    behavior: "smooth",
                  });
              }}
            >
              Analyze Your Document
              <ArrowRightOutlined />
            </Button> */}
          </div>

          {/* Small trust text */}
          <p className="mt-4 text-sm text-white/50">
            PDF · DOCX · PNG · JPG · Fast AI analysis
          </p>
        </div>
      </section>

      {/* ================================================== */}
      {/* UPLOAD AREA */}
      {/* ================================================== */}

      <section
        id="upload-section"
        className="relative rounded-t-[2.5rem] bg-white px-4 py-12 sm:px-6 md:py-16"
      >
        <div className="mx-auto max-w-6xl">
          {/* Section heading */}
          <div className="mb-8 text-center">
            <p className="text-sm font-semibold uppercase tracking-wider text-primary">
              Get Started
            </p>

            <h2 className="mt-2 text-3xl font-bold text-gray-900">
              Upload a document and let AI do the work
            </h2>

            <p className="mx-auto mt-3 max-w-2xl text-gray-500">
              Upload your file to generate insights, summaries and
              interact directly with your document.
            </p>
          </div>

          {/* Existing Upload component */}
          <Upload />
        </div>
      </section>

      {/* ================================================== */}
      {/* FEATURES */}
      {/* ================================================== */}

      <section className="bg-white px-6 pb-20">
        <div className="mx-auto grid max-w-6xl gap-4 md:grid-cols-3">
          <Feature
            icon="✦"
            title="AI Analysis"
            description="Extract important information and insights from your documents automatically."
          />

          <Feature
            icon="💬"
            title="Chat With Your Document"
            description="Ask questions directly and get AI-powered answers based on your document."
          />

          <Feature
            icon="⚡"
            title="Fast Results"
            description="Get summaries and answers quickly without manually going through every page."
          />
        </div>
      </section>
    </main>
  );
};

const Feature = ({
  icon,
  title,
  description,
}: {
  icon: string;
  title: string;
  description: string;
}) => {
  return (
    <div className="rounded-2xl border border-gray-200 bg-gray-50 p-6 transition hover:-translate-y-1 hover:shadow-md">
      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-lg text-primary">
        {icon}
      </div>

      <h3 className="mt-5 font-semibold text-gray-900">
        {title}
      </h3>

      <p className="mt-2 text-sm leading-6 text-gray-500">
        {description}
      </p>
    </div>
  );
};

const Step = ({
  number,
  title,
  description,
}: {
  number: string;
  title: string;
  description: string;
}) => {
  return (
    <div className="relative">
      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-white/10 text-sm font-semibold">
        {number}
      </div>

      <h3 className="mt-5 font-semibold">
        {title}
      </h3>

      <p className="mx-auto mt-2 max-w-xs text-sm leading-6 text-white/50">
        {description}
      </p>
    </div>
  );
};

export default Home;