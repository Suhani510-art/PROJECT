import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Loader2 } from "lucide-react";

const loadingSteps = [
  "Extracting skills from resume...",
  "Analyzing job requirements...",
  "Generating personalized roadmap...",
];

//  DUMMY DATA
const dummyData = {
  userLevel: "Intermediate",
  userSkills: ["HTML", "CSS", "JavaScript", "React"],
  requiredSkills: ["HTML", "CSS", "JavaScript", "React", "Node.js", "MongoDB", "Git"],
  missingSkills: [
    { skill: "Node.js", estimatedTime: "3 weeks", levelNeeded: "Intermediate" },
    { skill: "MongoDB", estimatedTime: "2 weeks", levelNeeded: "Beginner" },
    { skill: "Git", estimatedTime: "1 week", levelNeeded: "Beginner" }
  ],
  roadmap: [
    "Learn Git and version control",
    "Understand backend with Node.js",
    "Work with databases using MongoDB",
    "Build full stack projects",
    "Prepare for interviews"
  ]
};

const ResultsView = () => {
  const navigate = useNavigate();
  const location = useLocation();

  //  fallback logic
  const result = location.state || dummyData;

  const [loading, setLoading] = useState(true);
  const [completed, setCompleted] = useState(new Set());

  useEffect(() => {
    let step = 0;
    const interval = setInterval(() => {
      step++;
      if (step >= loadingSteps.length) {
        clearInterval(interval);
        setTimeout(() => setLoading(false), 600);
      }
    }, 1200);
    return () => clearInterval(interval);
  }, []);

  const toggleSkill = (skill) => {
    setCompleted((prev) => {
      const next = new Set(prev);
      next.has(skill) ? next.delete(skill) : next.add(skill);
      return next;
    });
  };

  const totalSkills = result.missingSkills?.length || 0;
  const completedCount = completed.size;

  const progressPercent =
    totalSkills > 0
      ? Math.round((completedCount / totalSkills) * 100)
      : 0;

  const totalRequired = result.requiredSkills?.length || 0;
  const userHave = result.userSkills?.length || 0;

  const matchScore =
    totalRequired > 0
      ? Math.round((userHave / totalRequired) * 100)
      : 0;

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white dark:bg-black">
        <motion.div className="p-10 space-y-6 border border-gray-300 dark:border-gray-700 rounded-xl shadow bg-white dark:bg-gray-900 text-black dark:text-white">
          <Loader2 className="h-8 w-8 animate-spin mx-auto" />
          {loadingSteps.map((step, i) => (
            <p key={i}>{step}</p>
          ))}
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-6 space-y-10 max-w-5xl mx-auto bg-white dark:bg-black text-black dark:text-white">

      {/* Back */}
      <button
        onClick={() => navigate("/dashboard")}
        className="flex items-center gap-2 text-sm hover:opacity-70"
      >
        <ArrowLeft size={16} /> Back
      </button>

      <h1 className="text-3xl font-bold text-center">
        Your Personalized Learning Roadmap
      </h1>

      {/* Match Score + Level */}
      <div className="grid md:grid-cols-2 gap-6">

        <div className="border border-gray-300 dark:border-gray-700 p-6 rounded-xl shadow text-center bg-white dark:bg-gray-900">
          <h2 className="font-semibold mb-2">Skill Match</h2>
          <p className="text-3xl font-bold text-green-500">
            {matchScore}%
          </p>
        </div>

        <div className="border border-gray-300 dark:border-gray-700 p-6 rounded-xl shadow text-center bg-white dark:bg-gray-900">
          <h2 className="font-semibold mb-2">Your Level</h2>
          <p className="text-xl font-bold text-blue-500">
            {result.userLevel}
          </p>
        </div>

      </div>

      {/* Skills Section */}
      <div className="grid md:grid-cols-2 gap-6">

        {/* Your Skills */}
        <div className="border border-gray-300 dark:border-gray-700 p-4 rounded-xl shadow bg-white dark:bg-gray-900">
          <h2 className="font-semibold mb-2">Your Skills</h2>
          <div className="flex flex-wrap gap-2">
            {result.userSkills?.map((s, i) => (
              <span
                key={i}
                className="px-3 py-1 bg-green-200 dark:bg-green-700 rounded-full text-sm"
              >
                ✔ {s}
              </span>
            ))}
          </div>
        </div>

        {/* Missing Skills */}
        <div className="border border-gray-300 dark:border-gray-700 p-4 rounded-xl shadow bg-white dark:bg-gray-900">
          <h2 className="font-semibold mb-2">Skill Gap</h2>
          <div className="flex flex-wrap gap-2">
            {result.missingSkills?.map((item, i) => (
              <button
                key={i}
                onClick={() => toggleSkill(item.skill)}
                className="px-3 py-1 bg-red-200 dark:bg-red-700 rounded-full text-sm hover:scale-105 transition"
              >
                {completed.has(item.skill) ? "✔ " : "○ "}
                {item.skill}
              </button>
            ))}
          </div>
        </div>

      </div>

      {/* Required Skills */}
      <div className="border border-gray-300 dark:border-gray-700 p-4 rounded-xl shadow bg-white dark:bg-gray-900">
        <h2 className="font-semibold mb-2">Required Skills</h2>
        <div className="flex flex-wrap gap-2">
          {result.requiredSkills?.map((s, i) => (
            <span
              key={i}
              className="px-3 py-1 bg-blue-200 dark:bg-blue-700 rounded-full text-sm"
            >
              {s}
            </span>
          ))}
        </div>
      </div>

      {/* Timeline */}
      <div className="space-y-6">
        <h2 className="font-semibold text-xl">Learning Timeline</h2>

        {result.roadmap?.map((step, i) => {
          const skillData = result.missingSkills?.find(s =>
            step.toLowerCase().includes(s.skill.toLowerCase())
          );

          return (
            <div key={i} className="flex items-start gap-4">

              <div className="flex flex-col items-center">
                <div className="w-4 h-4 bg-green-500 rounded-full"></div>
                {i !== result.roadmap.length - 1 && (
                  <div className="w-1 h-16 bg-gray-300 dark:bg-gray-700"></div>
                )}
              </div>

              <div className="border border-gray-300 dark:border-gray-700 p-4 rounded-xl shadow w-full bg-white dark:bg-gray-900">
                <p className="font-semibold">
                  Step {i + 1}: {step}
                </p>

                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                  Duration: {skillData?.estimatedTime || "2 weeks"}
                </p>

                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Level: {skillData?.levelNeeded || "Beginner"}
                </p>
              </div>

            </div>
          );
        })}
      </div>

      {/* Progress */}
      <div className="border border-gray-300 dark:border-gray-700 p-4 rounded-xl shadow text-center bg-white dark:bg-gray-900">
        <p className="font-medium">
          Progress: {completedCount}/{totalSkills} ({progressPercent}%)
        </p>

        <div className="w-full bg-gray-200 dark:bg-gray-700 h-3 rounded mt-3">
          <div
            className="bg-green-500 h-3 rounded transition-all"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

    </div>
  );
};

export default ResultsView;