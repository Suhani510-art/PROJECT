import { useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Upload, FileText, Loader2, Check } from "lucide-react";
import { Button } from "@/components/ui/button";

const experienceLevels = ["Fresher", "1-2 Years", "3-5 Years", "5+ Years"];

const processingSteps = [
  { label: "Extracting skills from resume", duration: 1500 },
  { label: "Analyzing job requirements", duration: 1200 },
  { label: "Generating personalized roadmap", duration: 1800 },
];

const Dashboard = () => {
  const navigate = useNavigate();

  const [resumeFile, setResumeFile] = useState(null);
  const [jobDesc, setJobDesc] = useState("");
  const [experience, setExperience] = useState("");
  const [processing, setProcessing] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [dragOver, setDragOver] = useState(false);

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files[0];
    if (file) setResumeFile(file);
  }, []);

  const handleFileChange = (e) => {
    if (e.target.files?.[0]) {
      setResumeFile(e.target.files[0]);
    }
  };

  const handleGenerate = async () => {
    if (!resumeFile || !jobDesc) {
      alert("Please upload resume and enter job description");
      return;
    }

    setProcessing(true);
    setCurrentStep(0);

    try {
      // fake steps animation
      for (let i = 0; i < processingSteps.length; i++) {
        setCurrentStep(i);
        await new Promise((r) =>
          setTimeout(r, processingSteps[i].duration)
        );
      }

      const formData = new FormData();
      formData.append("resumeFile", resumeFile);
      formData.append("jdText", jobDesc);
      formData.append("experience", experience);

      const res = await fetch(
        "http://localhost:8080/api/generate-roadmap",
        {
          method: "POST",
          body: formData,
        }
      );

      const text = await res.text();
      console.log("Response:", text);

      if (!res.ok) throw new Error(text);

      const data = JSON.parse(text);

      navigate("/results", { state: data });

    } catch (err) {
      console.error(err);

      //  DUMMY DATA (fallback)
      const dummyData = {
        userLevel: "Intermediate",
        userSkills: ["HTML", "CSS", "JavaScript", "React"],
        requiredSkills: [
          "HTML",
          "CSS",
          "JavaScript",
          "React",
          "Node.js",
          "MongoDB",
          "Git",
        ],
        missingSkills: [
          {
            skill: "Node.js",
            estimatedTime: "3 weeks",
            levelNeeded: "Intermediate",
          },
          {
            skill: "MongoDB",
            estimatedTime: "2 weeks",
            levelNeeded: "Beginner",
          },
          {
            skill: "Git",
            estimatedTime: "1 week",
            levelNeeded: "Beginner",
          },
        ],
        roadmap: [
          "Learn Git and version control",
          "Understand backend with Node.js",
          "Work with databases using MongoDB",
          "Build full stack projects",
          "Prepare for interviews",
        ],
      };

      

      navigate("/results", { state: dummyData });

    } finally {
      setProcessing(false);
    }
  };

  const canGenerate = resumeFile && jobDesc.length > 20;

  return (
    <div className="min-h-screen bg-white text-black dark:bg-black dark:text-white">
      <div className="max-w-3xl mx-auto py-16 px-4 space-y-8">

        {/* Heading */}
        <motion.div
          className="text-center space-y-3"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-3xl font-bold">
            Analyze Your Career Gap
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Upload your resume and target job to get started.
          </p>
        </motion.div>

        <AnimatePresence mode="wait">
          {processing ? (
            <motion.div
              key="processing"
              className="rounded-xl border p-10 space-y-6 shadow-lg 
              bg-white border-gray-300 
              dark:bg-gray-900 dark:border-gray-700"
            >
              <Loader2 className="h-8 w-8 mx-auto animate-spin text-teal-500" />

              {processingSteps.map((step, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-6 h-6 flex items-center justify-center rounded-full text-xs 
                  bg-gray-200 text-black 
                  dark:bg-gray-700 dark:text-white">
                    {i < currentStep ? <Check size={12} /> : i + 1}
                  </div>
                  <span className="text-sm text-gray-700 dark:text-gray-300">
                    {step.label}
                  </span>
                </div>
              ))}
            </motion.div>
          ) : (
            <motion.div className="space-y-6">

              {/* Upload */}
              <div
                onDrop={handleDrop}
                onDragOver={(e) => {
                  e.preventDefault();
                  setDragOver(true);
                }}
                onDragLeave={() => setDragOver(false)}
                onClick={() =>
                  document.getElementById("resume-input")?.click()
                }
                className={`rounded-xl border-2 border-dashed p-8 text-center cursor-pointer transition
                ${
                  dragOver
                    ? "border-teal-500 bg-gray-100 dark:bg-gray-800"
                    : "border-gray-300 bg-gray-50 hover:bg-gray-100 dark:border-gray-700 dark:bg-gray-900 dark:hover:bg-gray-800"
                }`}
              >
                <input
                  id="resume-input"
                  type="file"
                  className="hidden"
                  onChange={handleFileChange}
                />

                {resumeFile ? (
                  <div className="flex justify-center items-center gap-3">
                    <FileText />
                    <span>{resumeFile.name}</span>
                  </div>
                ) : (
                  <>
                    <Upload className="mx-auto mb-2 text-gray-500" />
                    <p className="text-gray-500">
                      Drop your resume here
                    </p>
                  </>
                )}
              </div>

              {/* Job Desc */}
              <textarea
                value={jobDesc}
                onChange={(e) => setJobDesc(e.target.value)}
                placeholder="Paste job description..."
                className="w-full h-36 p-4 rounded-xl border 
                bg-white text-black border-gray-300 placeholder-gray-500
                dark:bg-gray-900 dark:text-white dark:border-gray-700 dark:placeholder-gray-400
                focus:outline-none focus:ring-2 focus:ring-teal-500"
              />

              <div className="flex justify-between items-center mt-1">
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  Minimum 20 characters required
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  {jobDesc.length}/20
                </p>
              </div>

              {/* Experience */}
              <div className="flex gap-3 flex-wrap">
                {experienceLevels.map((lvl) => (
                  <button
                    key={lvl}
                    onClick={() => setExperience(lvl)}
                    className={`px-4 py-2 rounded-lg text-sm transition
                    ${
                      experience === lvl
                        ? "bg-teal-500 text-black"
                        : "bg-gray-200 text-gray-800 hover:bg-gray-300 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700"
                    }`}
                  >
                    {lvl}
                  </button>
                ))}
              </div>

              {/* Button */}
              <Button
                onClick={handleGenerate}
                disabled={!canGenerate || processing}
                className="w-full bg-teal-500 hover:bg-teal-600 text-black font-semibold"
              >
                {processing ? "Generating..." : "Generate Roadmap"}
              </Button>

            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Dashboard;