import { Button, Modal } from "antd";
import { BiCheckCircle } from "react-icons/bi";
import { BsCheckCircle } from "react-icons/bs";

const summaryPoints = [
  "AI-powered interview analysis.",
  "Identifies strengths and weaknesses.",
  "Provides actionable improvement tips.",
  "Tracks communication and confidence.",
  "Generates an overall performance score.",
];

const SummaryPoints = () => {
  return (
    <>
    <div className="">
      <div className="flex justify-end items-end m-4">
    <Button
  className="
    relative overflow-hidden
    bg-linear-to-r! from-primary! via-primary-medium! to-primary-dark! text-white! font-semibold! px-6 py-2.5! rounded-xl! shadow-lg! hover:shadow-2xl! hover:scale-105! active:scale-95! transition-all! duration-300!
    before:absolute! before:top-0! before:-left-1/2! before:h-full! before:w-1/3! before:rotate-12! before:bg-white/20! before:blur-md! before:animate-[shine_2.5s_linear_infinite]!
  ">
  ✨ AI Formatizer
</Button>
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
              DOC-7K9P2XQF
            </span>
          </div>
        </div>

        <div className="rounded-2xl border border-gray-200 bg-white/70 backdrop-blur-xl p-6 shadow-sm">
          <ul className="space-y-4">
            {summaryPoints.map((point, index) => (
              <li key={index} className="flex items-start gap-3">
                <BsCheckCircle size={20} className="text-primary mt-0.5" />
                <span className="text-gray-700">{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>

<Modal
  open={true}
  // onCancel={handleCancel}
  // onOk={handleOk}
  title="Dogcument"

  width={850} // Large width
  okText='Generate Using AI'
  okButtonProps={{style: {background: "#0f0e47"}}}
>

</Modal>
    </>
  );
};

export default SummaryPoints;
