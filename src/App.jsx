//c
import { useState, useRef, useEffect } from "react";
import axios from "axios";

// function CheckingText() {
//   const [dots, setDots] = useState("");

//   useEffect(() => {
//     const interval = setInterval(() => {
//       setDots((prev) => {
//         if (prev.length >= 3) return "";
//         return prev + ".";
//       });
//     }, 500);

//     return () => clearInterval(interval);
//   }, []);

//   return (
//     <div className="flex items-center space-x-2">
//       <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></div>
//       <span>Checking{dots}</span>
//     </div>
//   );
// }


function CheckingText() {
  // const [dots, setDots] = useState("");

  // useEffect(() => {
  //   const interval = setInterval(() => {
  //     setDots((prev) => {
  //       if (prev.length >= 3) return "";
  //       return prev + ".";
  //     });
  //   }, 500);

  //   return () => clearInterval(interval);
  // }, []);

  return (
    <div className="flex items-center space-x-2">
      <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></div>
      <span>Checking</span>
    </div>
  );
}

function App() {
  const [text, setText] = useState("");
  const [output, setOutput] = useState(null);
  const [loading, setLoading] = useState(false);
  const outputRef = useRef(null);
   const inputRef = useRef(null);

    useEffect(() => {
    if (inputRef.current) {
      inputRef.current.focus(); // ✅ auto-focus on mount/refresh
    }
  }, []);

  const handleSubmit = async () => {
    if (!text.trim()) return;

    setLoading(true);
    try {
      const res = await axios.post(
        // "http://localhost:5000/api/compliance/check",
        `${import.meta.env.VITE_API_BASE_URL}/api/compliance/check`,
        { text },
        { withCredentials: true }
      );
      setOutput(res.data);

      setTimeout(() => {
        outputRef.current?.scrollIntoView({ behavior: "smooth" });
      }, 100);
    } catch (err) {
      console.error("Error:", err);
      setOutput({ error: "Failed to connect to server" });
    } finally {
      setLoading(false);
    }
  };

  const hasIssues = output?.compliance?.issues?.length > 0;
  const isCompliant = output && !output.error && !hasIssues;

  return (
    <div className="min-h-screen relative bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
      {/* Background Elements */}
      <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-indigo-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
      </div>

      <div className="relative z-10 min-h-screen flex flex-col items-center justify-start p-4 md:p-8">
        {/* Header */}
        <div className="text-center mb-8 max-w-4xl">
          <div className="flex items-center justify-center mb-4">
            <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-3 rounded-2xl shadow-lg">
              <svg
                className="w-8 h-8 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                />
              </svg>
            </div>
          </div>
          {/* bg-gradient-to-r from-blue-700 via-indigo-700 to-purple-700 bg-clip-text text-transparent */}
          <h1 className="text-4xl md:text-5xl font-bold gradient-text mb-4">
            Compliance Checker
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Ensure your content meets regulatory standards with AI-powered
            compliance checker. Get instant feedback and improvement
            suggestions.
          </p>
        </div>

        {/* Main Content Cardsafari-glass  bg-white/80 backdrop-blur-sm */}
        <div className="w-full max-w-6xl safari-glass rounded-3xl shadow-2xl border border-white/20 p-6 md:p-8 mb-8">
          {/* Input Section */}
          <div className="mb-8">
            <div className="relative">
              <textarea
              ref={inputRef} 
                className="w-full h-80 p-4 appearance-none border-2 border-gray-100 rounded-2xl shadow-sm focus:outline-none focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-300 resize-none bg-gray-50/50 text-gray-800 placeholder-gray-500"
                placeholder="Paste your content that needs compliance review..."
                value={text}
                onChange={(e) => setText(e.target.value)}
              />
              <div className="absolute bottom-4 right-4 text-sm text-gray-400">
                {text.length} characters
              </div>
            </div>
            {/* <div className="bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200 rounded-xl p-4">
            <div className="flex items-start">
              
              <div>
                <p className="text-xs text-amber-700 leading-relaxed">
                  <span className="font-medium text-xs text-amber-800 mr-2">
                    Disclaimer:
                  </span>
                  AI-generated responses can make mistakes. Consult your
                  medical, legal, and regulatory teams before use.
                </p>
              </div>
            </div>
          </div> */}
            <div className="mt-4">
              <p className="text-xs text-gray-500 leading-relaxed">
                <span className="font-medium text-gray-600 mr-1">
                  Disclaimer:
                </span>
                This is an experimental project. AI-generated responses can make mistakes. Consult your medical,
                legal, and regulatory teams before use.
              </p>
            </div>
          </div>

          {/* Action Button */}
          <div className="flex justify-center mb-8">
            <button
              onClick={handleSubmit}
              className="button-fix group relative px-8 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold rounded-2xl shadow-lg hover:shadow-xl disabled:opacity-50 transition-all duration-300 transform hover:scale-105 disabled:hover:scale-100 min-w-48"
              disabled={loading || !text.trim()}
            >
              <div className="flex items-center justify-center space-x-2">
                {loading ? (
                  <CheckingText />
                ) : (
                  <>
                    {/* <svg
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"
                      />
                    </svg> */}
                    <span>Check</span>
                  </>
                )}
              </div>
              {!loading && (
                <div className="absolute inset-0 bg-gradient-to-r from-blue-700 to-indigo-700 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10"></div>
              )}
            </button>
          </div>
        </div>

        {/* Results Section */}
        {(output || loading) && (
          <div
            ref={outputRef}
            className="w-full max-w-6xl safari-glass rounded-3xl shadow-2xl border border-white/20 p-6 md:p-8"
          >
            <div className="flex items-center mb-6">
              <div
                className={`p-2 rounded-xl mr-3 ${
                  loading
                    ? "bg-blue-100"
                    : output?.error
                    ? "bg-red-100"
                    : isCompliant
                    ? "bg-green-100"
                    : "bg-orange-100"
                }`}
              >
                {loading ? (
                  <div className="w-6 h-6 border-2 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
                ) : output?.error ? (
                  <svg
                    className="w-6 h-6 text-red-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.664-.833-2.464 0L3.34 16.5c-.77.833.192 2.5 1.732 2.5z"
                    />
                  </svg>
                ) : isCompliant ? (
                  <svg
                    className="w-6 h-6 text-green-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                ) : (
                  <svg
                    className="w-6 h-6 text-orange-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.664-.833-2.464 0L3.34 16.5c-.77.833.192 2.5 1.732 2.5z"
                    />
                  </svg>
                )}
              </div>
              <h2 className="text-2xl font-bold text-gray-800">
                {loading
                  ? "Check in Progress"
                  : output?.error
                  ? "Check Failed"
                  : isCompliant
                  ? "Compliance Verified"
                  : "Issues Detected"}
              </h2>
            </div>

            {loading ? (
              <div className="text-center py-12">
                {/* <div className="inline-flex items-center px-6 py-3 bg-blue-50 rounded-2xl">
                  <CheckingText />
                </div> */}
                {/* <p className="text-gray-600 mt-4">
                  Checking your content for issues...
                </p> */}
              </div>
            ) : output ? (
              output.error ? (
                <div className="bg-red-200 border-l-4 border-red-500 safari-strong-red p-6 rounded-2xl">
                  <div className="flex items-center">
                    <svg
                      className="w-5 h-5 text-red-400 mr-2"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.664-.833-2.464 0L3.34 16.5c-.77.833.192 2.5 1.732 2.5z"
                      />
                    </svg>
                    <p className="text-red-700 font-medium">{output.error}</p>
                  </div>
                </div>
              ) : isCompliant ? (
                <div className="bg-green-50 border-l-4 border-green-400 safari-strong-green p-6 rounded-2xl">
                  {/* <div className="flex items-center mb-2">
                    <svg
                      className="w-5 h-5 text-red-400 mr-2"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.664-.833-2.464 0L3.34 16.5c-.77.833.192 2.5 1.732 2.5z"
                      />
                    </svg>
                    <p className="text-green-800 font-semibold">
                      Content is compliant!
                    </p>
                  </div> */}
                  <p className="text-green-700">
                    {output.message ||
                      "No compliance issues were detected in your content."}
                  </p>
                </div>
              ) : (
                <div className="space-y-6">
                  {/* Issues Summary */}
                  <div className="bg-orange-50 border-l-4 border-orange-400 safari-strong-orange p-6 rounded-2xl">
                    <div className="flex items-center mb-2">
                      <svg
                        className="w-5 h-5 text-orange-600 mr-2"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.664-.833-2.464 0L3.34 16.5c-.77.833.192 2.5 1.732 2.5z"
                        />
                      </svg>
                      <p className="text-orange-800 font-semibold">
                        {output.compliance.issues.length} issue
                        {output.compliance.issues.length !== 1 ? "s" : ""} found
                      </p>
                    </div>
                    <p className="text-orange-700">
                      Review the issues below and consider the suggested
                      improvements.
                    </p>
                  </div>

                  {/* Individual Issues */}
                  <div className="space-y-6">
                    {output.compliance.issues.map((issue, idx) => (
                      <div
                        key={idx}
                        // className="bg-gradient-to-r from-gray-100 to-gray-10 rounded-2xl p-6 border border-gray-300 shadow-sm"
                        className="bg-gray-100 rounded-2xl p-6 border border-gray-200 shadow-md hover:shadow-lg transition-all duration-300"


                      >
                        {/* Issue Header */}
                        <div className="mb-4">
                          <div className="flex items-start justify-between mb-3">
                            <div className="flex-1">
                              <div className="flex items-center mb-2">
                                <span
                                  className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${
                                    issue.severity === "High"
                                      ? "bg-red-100 text-red-800"
                                      : issue.severity === "Medium"
                                      ? "bg-orange-100 text-orange-800"
                                      : "bg-yellow-100 text-yellow-800"
                                  }`}
                                >
                                  {issue.severity} Risk
                                </span>
                              </div>
                              <p className="text-gray-700 font-medium mb-2">
                                {issue.reason}
                              </p>
                            </div>
                          </div>

                          {/* Problematic Text bg-red-100 border border-red-300 */}
                          <div className="safari-red rounded-xl p-4 mb-4">
                            <p className="text-sm text-red-600 font-medium mb-1">
                              Flagged Content:
                            </p>
                            <p className="text-red-800 italic">
                              "{issue.sentence}"
                            </p>
                          </div>
                        </div>

                        {/* Suggestions */}
                        {issue.rewrites?.length > 0 && (
                          <div className="safari-green rounded-xl p-4">
                            <div className="flex items-center mb-3">
                              <svg
                                className="w-4 h-4 text-green-600 mr-2"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth={2}
                                  d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                                />
                              </svg>
                              <p className="text-sm font-semibold text-green-800">
                                Suggested Alternatives
                              </p>
                            </div>
                            <div className="space-y-2">
                              {issue.rewrites.map((rewrite, i) => (
                                <div key={i} className="flex items-start">
                                  <div className="w-2 h-2 bg-green-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                                  <p className="text-green-700 text-sm leading-relaxed">
                                    {rewrite.replace(/^[-*]+\s*/, "")}
                                  </p>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )
            ) : (
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <svg
                    className="w-8 h-8 text-gray-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                    />
                  </svg>
                </div>
                <p className="text-gray-500 text-lg">
                  Results will appear here
                </p>
                <p className="text-gray-400 text-sm mt-2">
                  Enter your content above and click "Check"
                </p>
              </div>
            )}
          </div>
        )}

        {/* Disclaimer */}
        {/* <div className="w-full max-w-6xl mt-8 pt-6 border-t border-gray-200">
  <div className="bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200 rounded-xl p-4"> */}
        {/* <div className="w-full max-w-6xl mt-6">
          <div className="bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200 rounded-xl p-4">
            <div className="flex items-start">
              
              <div>
                <p className="text-sm text-amber-700 leading-relaxed">
                  <span className="font-medium text-md text-amber-800 mr-2">
                    Disclaimer:
                  </span>
                  AI-generated responses can make mistakes. Consult your
                  medical, legal, and regulatory teams before use.
                </p>
              </div>
            </div>
          </div>
        </div> */}

        {/* Features Footer */}
        {/* <div className="mt-12 max-w-3xl grid grid-cols-1 md:grid-cols-2 gap-10">
          <div className="text-center p-6 bg-white/70 backdrop-blur-md rounded-2xl border border-white/20 shadow-lg">
            <div className="w-14 h-14 bg-green-100 rounded-xl flex items-center justify-center mx-auto mb-5">
              <svg
                className="w-7 h-7 text-green-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-3">
              Instant Analysis
            </h3>
            <p className="text-md text-gray-600 leading-relaxed">
              Real-time compliance checking with detailed feedback
            </p>
          </div>

          <div className="text-center p-6 bg-white/70 backdrop-blur-md rounded-2xl border border-white/20 shadow-lg">
            <div className="w-14 h-14 bg-purple-100 rounded-xl flex items-center justify-center mx-auto mb-5">
              <svg
                className="w-7 h-7 text-purple-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"
                />
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-3">
              Smart Suggestions
            </h3>
            <p className="text-md text-gray-600 leading-relaxed">
              AI-powered rewrites that maintain your message while ensuring
              compliance
            </p>
          </div>
        </div> */}
      </div>
    </div>
  );
}

export default App;

// //DS ui v4
// import { useState, useRef, useEffect } from "react";
// import axios from "axios";

// function CheckingText() {
//   const [dots, setDots] = useState("");

//   useEffect(() => {
//     const interval = setInterval(() => {
//       setDots((prev) => {
//         if (prev.length >= 3) return "";
//         return prev + ".";
//       });
//     }, 500);

//     return () => clearInterval(interval);
//   }, []);

//   return <span>Checking{dots}</span>;
// }

// function App() {
//   const [text, setText] = useState("");
//   const [output, setOutput] = useState(null);
//   const [loading, setLoading] = useState(false);
//   const outputRef = useRef(null);

//   const handleSubmit = async () => {
//     if (!text.trim()) return;

//     setLoading(true);
//     try {
//       const res = await axios.post(
//         "http://localhost:5000/api/compliance/check",
//         { text },
//         { withCredentials: true }
//       );
//       setOutput(res.data);

//       setTimeout(() => {
//         outputRef.current?.scrollIntoView({ behavior: "smooth" });
//       }, 100);
//     } catch (err) {
//       console.error("Error:", err);
//       setOutput({ error: "Failed to connect to server" });
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex flex-col items-center justify-start p-8 space-y-8">
//       {/* Header */}
//       <header className="w-full max-w-6xl text-center py-6">
//         <h1 className="text-4xl font-bold text-blue-800 mb-2">Compliance Checker</h1>
//         <p className="text-gray-600">Ensure your content meets regulatory requirements with AI-powered analysis</p>
//       </header>

//       {/* Main Content */}
//       <main className="w-full max-w-6xl space-y-8">
//         {/* Input Section */}
//         <section className="bg-white rounded-xl shadow-lg p-6 transition-all duration-300 hover:shadow-xl">
//           <div className="mb-4">
//             <label htmlFor="compliance-text" className="block text-sm font-medium text-gray-700 mb-2">
//               Enter text to check compliance
//             </label>
//             <textarea
//               id="compliance-text"
//               className="w-full h-80 p-4 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 resize-none"
//               placeholder="Paste your content here..."
//               value={text}
//               onChange={(e) => setText(e.target.value)}
//             />
//           </div>

//           <div className="flex justify-center">
//             <button
//               onClick={handleSubmit}
//               className="px-8 py-3 bg-gradient-to-r from-blue-600 to-indigo-700 text-white font-semibold rounded-lg shadow-md hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-300 disabled:opacity-50 flex items-center justify-center min-w-[180px]"
//               disabled={loading || !text.trim()}
//             >
//               {loading ? (
//                 <div className="flex items-center">
//                   <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
//                     <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
//                     <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
//                   </svg>
//                   <CheckingText />
//                 </div>
//               ) : (
//                 "Check Compliance"
//               )}
//             </button>
//           </div>
//         </section>

//         {/* Output Section */}
//         <section
//           ref={outputRef}
//           className="bg-white rounded-xl shadow-lg overflow-hidden transition-all duration-300"
//         >
//           <div className="bg-gray-800 text-white px-6 py-3">
//             <h2 className="text-lg font-semibold">Analysis Results</h2>
//           </div>

//           <div className="p-6 font-mono">
//             {output ? (
//               output.error ? (
//                 <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded">
//                   <div className="flex items-start">
//                     <div className="flex-shrink-0">
//                       <svg className="h-5 w-5 text-red-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
//                         <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
//                       </svg>
//                     </div>
//                     <div className="ml-3">
//                       <p className="text-sm text-red-700">{output.error}</p>
//                     </div>
//                   </div>
//                 </div>
//               ) : output.compliance ? (
//                 // ✅ Render full compliance object
//                 <div className="space-y-6">
//                   {output.compliance?.issues?.length > 0 ? (
//                     <div>
//                       <h3 className="text-lg font-bold mb-4 text-gray-800">
//                         Detected Issues
//                         <span className="ml-2 bg-red-100 text-red-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
//                           {output.compliance.issues.length} issue(s) found
//                         </span>
//                       </h3>
//                       <div className="space-y-4">
//                         {output.compliance.issues.map((issue, idx) => (
//                           <div
//                             key={idx}
//                             className="bg-gray-50 border-l-4 border-red-500 p-4 rounded-r-lg"
//                           >
//                             <p className="italic text-gray-600 mb-2">
//                               <span className="font-semibold">In sentence:</span> "{issue.sentence}"
//                             </p>
//                             <div className="flex items-center mb-3">
//                               <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800 mr-2">
//                                 Severity: {issue.severity}
//                               </span>
//                               <span className="text-sm text-gray-700">{issue.reason}</span>
//                             </div>

//                             {issue.rewrites?.length > 0 && (
//                               <div className="mt-4 pt-4 border-t border-gray-200">
//                                 <h4 className="text-md font-semibold mb-2 text-green-600 flex items-center">
//                                   <svg className="w-4 h-4 mr-1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
//                                     <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
//                                   </svg>
//                                   Suggested Compliant Rewrites
//                                 </h4>
//                                 <ul className="list-disc list-inside space-y-1 pl-5">
//                                   {issue.rewrites.map((r, i) => (
//                                     <li key={i} className="text-green-700">
//                                       {r.replace(/^[-*]+\s*/, "")}
//                                     </li>
//                                   ))}
//                                 </ul>
//                               </div>
//                             )}
//                           </div>
//                         ))}
//                       </div>
//                     </div>
//                   ) : (
//                     <div className="bg-green-50 border-l-4 border-green-500 p-4 rounded-r-lg">
//                       <div className="flex items-start">
//                         <div className="flex-shrink-0">
//                           <svg className="h-5 w-5 text-green-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
//                             <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
//                           </svg>
//                         </div>
//                         <div className="ml-3">
//                           <p className="text-sm text-green-700 font-medium">No compliance issues detected!</p>
//                         </div>
//                       </div>
//                     </div>
//                   )}
//                 </div>
//               ) : (
//                 // ✅ Handle "already suggested" type response
//                 <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded-r-lg">
//                   <div className="flex items-start">
//                     <div className="flex-shrink-0">
//                       <svg className="h-5 w-5 text-blue-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
//                         <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
//                       </svg>
//                     </div>
//                     <div className="ml-3">
//                       <p className="text-sm text-blue-700">{output.message}</p>
//                     </div>
//                   </div>
//                 </div>
//               )
//             ) : (
//               <div className="text-center py-8 text-gray-500">
//                 <svg className="mx-auto h-12 w-12 text-gray-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
//                 </svg>
//                 <p className="mt-2">Results will appear here after analysis</p>
//               </div>
//             )}

//             {/* ✅ Disclaimer always visible */}
//             <div className="mt-8 pt-6 border-t border-gray-200">
//               <p className="text-xs text-gray-500 italic">
//                 Disclaimer: AI-generated responses can make mistakes. Consult your medical, legal, and regulatory teams before use.
//               </p>
//             </div>
//           </div>
//         </section>
//       </main>

//       {/* Footer */}
//       <footer className="w-full max-w-6xl text-center pt-8">
//         <p className="text-sm text-gray-500">© {new Date().getFullYear()} Compliance Checker. All rights reserved.</p>
//       </footer>
//     </div>
//   );
// }

// export default App;

// //Gpt ui v3
// import { useState, useRef, useEffect } from "react";
// import axios from "axios";

// function CheckingText() {
//   const [dots, setDots] = useState("");

//   useEffect(() => {
//     const interval = setInterval(() => {
//       setDots((prev) => (prev.length >= 3 ? "" : prev + "."));
//     }, 500);
//     return () => clearInterval(interval);
//   }, []);

//   return <span>Checking{dots}</span>;
// }

// function App() {
//   const [text, setText] = useState("");
//   const [output, setOutput] = useState(null);
//   const [loading, setLoading] = useState(false);
//   const outputRef = useRef(null);

//   const handleSubmit = async () => {
//     if (!text.trim()) return;
//     setLoading(true);

//     try {
//       const res = await axios.post(
//         "http://localhost:5000/api/compliance/check",
//         { text },
//         { withCredentials: true }
//       );
//       setOutput(res.data);

//       setTimeout(() => {
//         outputRef.current?.scrollIntoView({ behavior: "smooth" });
//       }, 100);
//     } catch (err) {
//       console.error("Error:", err);
//       setOutput({ error: "Failed to connect to server" });
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-gray-800 text-white flex flex-col items-center p-8">
//       <h1 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300 drop-shadow-lg mb-6">
//         Compliance Checker
//       </h1>

//       {/* Input Section */}
//       <div className="w-full max-w-5xl bg-white/10 backdrop-blur-lg rounded-2xl shadow-xl p-6 space-y-4">
//         <textarea
//           className="w-full h-48 md:h-64 p-4 rounded-xl bg-gray-900/70 border border-gray-600 text-gray-100 shadow-inner focus:outline-none focus:ring-2 focus:ring-cyan-400 transition"
//           placeholder="✍️ Enter text to check compliance..."
//           value={text}
//           onChange={(e) => setText(e.target.value)}
//         />

//         <button
//           onClick={handleSubmit}
//           className="w-full md:w-auto px-8 py-3 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-semibold shadow-lg hover:opacity-90 transition disabled:opacity-50"
//           disabled={loading}
//         >
//           {loading ? <CheckingText /> : "🚀 Check Compliance"}
//         </button>
//       </div>

//       {/* Output Section */}
//       <div
//         ref={outputRef}
//         className="w-full max-w-6xl mt-10 bg-gray-900/90 rounded-2xl shadow-xl p-6 overflow-auto"
//       >
//         {output ? (
//           output.error ? (
//             <p className="text-red-400 font-semibold">{output.error}</p>
//           ) : output.compliance ? (
//             <div className="space-y-6">
//               {output.compliance?.issues?.length > 0 && (
//                 <div>
//                   <h2 className="text-xl font-bold text-red-400 mb-4">
//                     ⚠️Detected Issues
//                   </h2>
//                   <div className="space-y-6">
//                     {output.compliance.issues.map((issue, idx) => (
//                       <div
//                         key={idx}
//                         className="bg-gray-800/70 p-5 rounded-xl shadow-md border border-gray-700"
//                       >
//                         <p className="italic text-gray-300 mb-2">
//                           ⚠️In sentence: "{issue.sentence}"
//                         </p>
//                         <span
//                           className={`inline-block px-3 py-1 text-sm font-semibold rounded-full mb-3 ${
//                             issue.severity === "HIGH"
//                               ? "bg-red-500/20 text-red-300"
//                               : issue.severity === "MEDIUM"
//                               ? "bg-yellow-500/20 text-yellow-300"
//                               : "bg-blue-500/20 text-blue-300"
//                           }`}
//                         >
//                           {issue.severity} — {issue.reason}
//                         </span>

//                         {issue.rewrites?.length > 0 && (
//                           <div>
//                             <h3 className="text-green-400 font-semibold mb-2">
//                               Suggested Compliant Rewrites
//                             </h3>
//                             <ul className="list-disc list-inside space-y-1 text-green-300">
//                               {issue.rewrites.map((r, i) => (
//                                 <li key={i}>{r.replace(/^[-*]+\s*/, "")}</li>
//                               ))}
//                             </ul>
//                           </div>
//                         )}
//                       </div>
//                     ))}
//                   </div>
//                 </div>
//               )}
//             </div>
//           ) : (
//             <div className="bg-gray-800/70 p-4 rounded-lg shadow-md">
//               <p className="text-green-400">{output.message}</p>
//             </div>
//           )
//         ) : (
//           <span className="text-gray-500">Result will appear here...</span>
//         )}

//         {/* Disclaimer */}
//         <p className="mt-6 pt-4 border-t border-gray-700 text-xs text-gray-400 italic">
//           Disclaimer: AI-generated responses can make mistakes. Always consult
//           your medical, legal, and regulatory teams before use.
//         </p>
//       </div>
//     </div>
//   );
// }

// export default App;

// // UIv2
// import { useState, useRef, useEffect } from "react";
// import axios from "axios";

// function CheckingText() {
//   const [dots, setDots] = useState("");

//   useEffect(() => {
//     const interval = setInterval(() => {
//       setDots((prev) => {
//         if (prev.length >= 3) return "";
//         return prev + ".";
//       });
//     }, 500);

//     return () => clearInterval(interval);
//   }, []);

//   return <span>Checking{dots}</span>;
// }

// function App() {
//   const [text, setText] = useState("");
//   const [output, setOutput] = useState(null);
//   const [loading, setLoading] = useState(false);
//   const outputRef = useRef(null);

//   const handleSubmit = async () => {
//     if (!text.trim()) return;

//     setLoading(true);
//     try {
//       const res = await axios.post(
//         "http://localhost:5000/api/compliance/check",
//         { text },
//         { withCredentials: true }
//       );
//       setOutput(res.data);

//       setTimeout(() => {
//         outputRef.current?.scrollIntoView({ behavior: "smooth" });
//       }, 100);
//     } catch (err) {
//       console.error("Error:", err);
//       setOutput({ error: "Failed to connect to server" });
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="min-h-screen flex flex-col items-center justify-start p-8 space-y-6">
//       <h1 className="text-3xl font-bold text-blue-700">Compliance Checker</h1>

//       {/* Input */}
//       <textarea
//         className="w-full max-w-6xl h-80 p-3 border rounded-lg shadow-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//         placeholder="Enter text to check compliance..."
//         value={text}
//         onChange={(e) => setText(e.target.value)}
//       />

//       {/* Button */}
//       <button
//         onClick={handleSubmit}
//         className="px-6 py-2 bg-blue-600 text-white font-semibold rounded-lg shadow-lg hover:bg-blue-700 hover:shadow-lg disabled:opacity-50 transition"
//         disabled={loading}
//       >
//         {loading ? <CheckingText /> : "Check Compliance"}
//       </button>

//       {/* Output */}
//       <div
//         ref={outputRef}
//         className="w-full max-w-7xl bg-gray-900 text-gray-100 font-mono p-4 rounded-lg shadow-lg overflow-auto"
//       >
//         {output ? (
//           output.error ? (
//             <p className="text-red-400">{output.error}</p>
//           ) : output.compliance ? (
//             // ✅ Render full compliance object
//             <div className="space-y-6">
//               {output.compliance?.issues?.length > 0 && (
//                 <div>
//                   <h2 className="text-lg font-bold mb-2 text-red-400">
//                     Detected Issues
//                   </h2>
//                   <div className="space-y-6">
//                     {output.compliance.issues.map((issue, idx) => (
//                       <div
//                         key={idx}
//                         className="bg-gray-800 text-white p-4 rounded-lg shadow-md"
//                       >
//                         <p className="italic text-gray-300 mb-2">
//                           ⚠️ In sentence: "{issue.sentence}"
//                         </p>
//                         <p className="text-sm text-red-400 mb-2">
//                           Severity: {issue.severity} — {issue.reason}
//                         </p>

//                         {issue.rewrites?.length > 0 && (
//                           <>
//                             <h2 className="text-lg font-bold mb-2 text-green-400">
//                               Suggested Compliant Rewrites
//                             </h2>
//                             <ul className="list-disc list-inside space-y-1">
//                               {issue.rewrites.map((r, i) => (
//                                 <li key={i} className="text-green-300">
//                                   {r.replace(/^[-*]+\s*/, "")}
//                                 </li>
//                               ))}
//                             </ul>
//                           </>
//                         )}
//                       </div>
//                     ))}
//                   </div>
//                 </div>
//               )}
//             </div>
//           ) : (
//             // ✅ Handle "already suggested" type response
//             <div className="bg-gray-800 p-4 rounded-lg shadow-md">
//               {/* <p className="text-gray-300 mb-2">
//                 <span className="font-bold">Text:</span> "{output.input}"
//               </p> */}
//               <p className="text-green-400">{output.message}</p>
//             </div>
//           )
//         ) : (
//           <span className="text-gray-500">Result will appear here...</span>
//         )}

//         {/* ✅ Disclaimer always visible */}
//         <p className="mt-6 text-xs text-gray-400 italic">
//           Disclaimer: AI-generated responses can make mistakes. Consult your
//           medical, legal, and regulatory teams before use.
//         </p>
//       </div>
//     </div>
//   );
// }

// export default App;

// // everything perfect ui is old
// import { useState } from "react";
// import axios from "axios";

// function App() {
//   const [text, setText] = useState("");
//   const [output, setOutput] = useState(null);
//   const [loading, setLoading] = useState(false);

//   const handleSubmit = async () => {
//     if (!text.trim()) return;

//     setLoading(true);
//     try {
//       const res = await axios.post(
//         "http://localhost:5000/api/compliance/check",
//         { text },
//         { withCredentials: true }
//       );
//       setOutput(res.data);
//     } catch (err) {
//       console.error("Error:", err);
//       setOutput({ error: "Failed to connect to server" });
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="min-h-screen flex flex-col items-center justify-start p-8 space-y-6">
//       <h1 className="text-3xl font-bold text-blue-700">Compliance Checker</h1>

//       {/* Input */}
//       <textarea
//         className="w-full max-w-6xl h-32 p-3 border rounded-lg shadow-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//         placeholder="Enter text to check compliance..."
//         value={text}
//         onChange={(e) => setText(e.target.value)}
//       />

//       {/* Button */}
//       <button
//         onClick={handleSubmit}
//         className="px-6 py-2 bg-blue-600 text-white font-semibold rounded-lg shadow-lg hover:bg-blue-700 hover:shadow-lg disabled:opacity-50 transition"
//         disabled={loading}
//       >
//         {loading ? "Checking..." : "Check Compliance"}
//       </button>

//        {/* Output */}
//       <div className="w-full max-w-7xl bg-gray-900 text-gray-100 font-mono p-4 rounded-lg shadow-lg overflow-auto">
//         {output ? (
//           output.error ? (
//             <p className="text-red-400">{output.error}</p>
//           ) : output.compliance ? (
//             // ✅ Render full compliance object (issues, rewrites, etc.)
//             <div className="space-y-6">
//               {output.compliance?.issues?.length > 0 && (
//                 <div>
//                   <h2 className="text-lg font-bold mb-2 text-red-400">
//                     Detected Issues
//                   </h2>
//                   <div className="space-y-6">
//                     {output.compliance.issues.map((issue, idx) => (
//                       <div
//                         key={idx}
//                         className="bg-gray-800 text-white p-4 rounded-lg shadow-md"
//                       >
//                         <p className="italic text-gray-300 mb-2">
//                           ⚠️ In sentence: "{issue.sentence}"
//                         </p>
//                         <p className="text-sm text-red-400 mb-2">
//                           Severity: {issue.severity} — {issue.reason}
//                         </p>
//                         <h2 className="text-lg font-bold mb-2 text-green-400">
//                           Suggested Compliant Rewrites
//                         </h2>
//                         <ul className="list-disc list-inside space-y-1">
//                           {issue.rewrites.map((r, i) => (
//                             <li key={i} className="text-green-300">
//                               {r.replace(/^[-*]+\s*/, "")}
//                             </li>
//                           ))}
//                         </ul>
//                       </div>
//                     ))}
//                   </div>
//                 </div>
//               )}

//               {/* Disclaimer */}
//               <p className="mt-6 text-xs text-gray-400 italic">
//                 Disclaimer: AI-generated responses can make mistakes.
//                 Consult your medical, legal, and regulatory teams before use.
//               </p>
//             </div>
//           ) : (
//             // ✅ Handle "already suggested" type response
//             <div className="bg-gray-800 p-4 rounded-lg shadow-md">
//               <p className="text-gray-300 mb-2">
//                 <span className="font-bold">Input:</span> "{output.input}"
//               </p>
//               <p className="text-green-400">{output.message}</p>
//             </div>
//           )
//         ) : (
//           <span className="text-gray-500">Result will appear here...</span>
//         )}
//       </div>
//     </div>
//   );
// }

// export default App;

// import { useState } from "react";
// import axios from "axios";

// function App() {
//   const [text, setText] = useState("");
//   const [output, setOutput] = useState(null);
//   const [loading, setLoading] = useState(false);

//   const handleSubmit = async () => {
//     if (!text.trim()) return;

//     setLoading(true);
//     try {
//       const res = await axios.post(
//         "http://localhost:5000/api/compliance/check",
//         { text }
//       );
//       setOutput(res.data);
//     } catch (err) {
//       console.error("Error:", err);
//       setOutput({ error: "Failed to connect to server" });
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="min-h-screen flex flex-col items-center justify-start p-8 space-y-6">
//       <h1 className="text-3xl font-bold text-blue-700">Compliance Checker</h1>

//       {/* Input */}
//       <textarea
//         className="w-full max-w-6xl h-32 p-3 border rounded-lg shadow-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//         placeholder="Enter text to check compliance..."
//         value={text}
//         onChange={(e) => setText(e.target.value)}
//       />

//       {/* Button */}
//       <button
//         onClick={handleSubmit}
//         className="px-6 py-2 bg-blue-600 text-white font-semibold rounded-lg shadow-lg hover:bg-blue-700 hover:shadow-lg disabled:opacity-50 transition"
//         disabled={loading}
//       >
//         {loading ? "Checking..." : "Check Compliance"}
//       </button>

//       {/* Output */}
//       {/* <div className="w-full max-w-3xl bg-gray-900 text-gray-100 font-mono p-4 rounded-lg shadow-lg overflow-auto"> */}
//       <div className="w-full max-w-7xl bg-gray-900 text-gray-100 font-mono p-4 rounded-lg shadow-lg overflow-auto">

//         {output ? (
//           <div className="space-y-6">
//             {/* Highlighted HTML */}
//             <div
//   className="bg-white text-black p-4 rounded-lg max-h-80 overflow-y-auto whitespace-pre-wrap"
//   dangerouslySetInnerHTML={{ __html: output.highlightedHtml }}
// />

//             {/* Compliance Summary */}
//             {/* <div>
//               <h2 className="text-lg font-bold mb-2">Compliance Summary</h2>
//               <p>
//                 <span className="font-bold">Risk Score:</span>{" "}
//                 {output.compliance?.riskScore}
//               </p>
//               <p>
//                 <span className="font-bold">Risk Level:</span>{" "}
//                 <span
//                   className={
//                     output.compliance?.level === "RED"
//                       ? "text-red-400"
//                       : output.compliance?.level === "AMBER"
//                       ? "text-yellow-400"
//                       : "text-green-400"
//                   }
//                 >
//                   {output.compliance?.level}
//                 </span>
//               </p>
//             </div> */}

//             {/* ✅ Rewritten Compliant Text */}
//             {/* ✅ Rewritten Compliant Suggestions */}
//             {output.rewrittenSuggestions &&
//               output.rewrittenSuggestions.length > 0 && (
//                 <div>
//                   <h2 className="text-lg font-bold mb-2 text-green-400">
//                     Suggested Compliant Rewrites
//                   </h2>

//                   <div className="space-y-6">
//                     {output.rewrittenSuggestions.map((item, idx) => (
//                       <div
//                         key={idx}
//                         className="bg-gray-800 text-white p-4 rounded-lg shadow-md"
//                       >
//                         {/* <p className="font-semibold text-red-400 mb-1">
//             ⚠️ Issue ({item.severity}): {item.issue}
//           </p> */}
//                         <p className="italic text-gray-300 mb-2">
//                           Compliance alert in: "{item.originalSentence}"
//                         </p>

//                         <ul className="list-disc list-inside space-y-1">
//                           {item.rewrites.map((r, i) => (
//                             <li key={i} className="text-green-300">
//                              {r.replace(/^[-*]+\s*/, "")}
//                               {" "}
//                               {/* remove '*' if Gemini adds it */}
//                             </li>
//                           ))}
//                         </ul>
//                       </div>
//                     ))}
//                   </div>

//                   {/* Disclaimer */}
//                   <p className="mt-6 text-xs text-gray-400 italic">
//                     Disclaimer⚠️: These AI-generated rewrites are suggestions
//                     only. Please consult your medical, legal, and regulatory
//                     teams before use.
//                   </p>
//                 </div>
//               )}

//             {/* Risk Calculation Logic */}
//             {/* <div>
//               <h2 className="text-lg font-bold mb-4">Risk Calculation Logic</h2>
//               <div className="flex flex-col md:flex-row gap-8">
//                 <div className="flex-1 ">
//                   <p className="mb-2 font-semibold">Risk Score Mapping:</p>
//                   <ul className="list-disc list-inside text-sm">
//                     <li>HIGH = 3</li>
//                     <li>MEDIUM = 2</li>
//                     <li>LOW = 1</li>
//                   </ul>
//                 </div>

//                 <div className="flex-1">
//                   <p className="mb-2 font-semibold">Risk Levels:</p>
//                   <ul className="list-disc list-inside text-sm">
//                     <li>
//                       <span className="text-green-400 font-semibold">
//                         GREEN
//                       </span>{" "}
//                       = riskScore &lt; 3
//                     </li>
//                     <li>
//                       <span className="text-yellow-400 font-semibold">
//                         AMBER
//                       </span>{" "}
//                       = riskScore ≥ 3
//                     </li>
//                     <li>
//                       <span className="text-red-400 font-semibold">RED</span> =
//                       riskScore ≥ 6
//                     </li>
//                   </ul>
//                 </div>
//               </div>
//             </div> */}
//           </div>
//         ) : (
//           <span className="text-gray-500">Result will appear here...</span>
//         )}
//       </div>
//     </div>
//   );
// }

// export default App;
