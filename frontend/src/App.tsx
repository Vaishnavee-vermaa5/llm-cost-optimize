import { useState } from 'react'
import './App.css'

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from "recharts";
  
type ModelComparison = {
  model: string;
  provider: string;
  monthlyCost: number;
  savings: number;
};

type AnalysisResult = {
  success: boolean;
  message: string;
  estimatedMonthlyCost: number;
  modelComparison: ModelComparison[];
};

function App() {
    const [provider , setProvider] = useState('')
    const [monthlyRequests , setMonthlyRequests] = useState ('')
    const [inputTokens, setInputTokens] = useState('')
    const [OutputTokens , setOutputTokens] = useState ('')
    const [monthlyCost , setMonthlyCost] = useState('')
    const [useCase , setUseCase] = useState('')
    const [workloadDescription, setworkloadDescription] = useState ('')
    const [currentModel, setCurrentModel] = useState('')    
 
  const [analysisResult, setAnalysisResult] =
    useState<AnalysisResult | null>(null);

  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (
    e: React.SubmitEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    const data = {
      provider,
      currentModel,
      monthlyRequests,
      inputTokens,
      OutputTokens,
      monthlyCost,
      useCase,
      workloadDescription,
    };

  //   // Clear previous results and errors
    setError(null);
    setAnalysisResult(null);
    setLoading(true);
 
       try {
     const response = await fetch("https://llm-cost-optimize-api.onrender.com/api/intake", 
     
       {
      method: "POST",
      headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      ...data,
      description: workloadDescription,
    }),
  });

   const result = await response.json();

  if (!response.ok) {
    throw new Error(
      result.message || "Something went wrong"
         );
  }
      
      setAnalysisResult(result);
      console.log("Backend Response:", result);
      console.log("Model Comparison Data:", result.modelComparison);


     // Reset form after successful submission
        setProvider("");
        setMonthlyRequests("");
       setInputTokens("");
       setOutputTokens("");
        setMonthlyCost("");
         setUseCase("");
         setworkloadDescription("");
        setCurrentModel("");
        
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to connect to server"
      );

      console.error("Backend Error:", err);

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">
      <nav className="navbar">
        <h2>LLM Cost Optimizer</h2>
        <button>Get Started</button>
      </nav>

      <main className="hero">
        <h1>
          Reduce Your LLM Costs.
          <br />
          Optimize Your AI Spending.
        </h1>

        <p>
          Analyze your AI workload, compare models
          and discover smarter ways to save money.
        </p>

          <button>Analyze My Workload</button>
           </main>

       <section className="workload">
         <h2>Analyze Your AI Workload</h2>

         <form onSubmit={handleSubmit} >
           <label>AI Provider</label>
           <select value={provider} 
           onChange={(e)=>{setProvider(e.target.value); 
            setCurrentModel("");
            }}  required>

             <option value="" disabled>Select Provider</option>
             <option  value="OpenAI">OpenAI</option>
             <option  value="Anthropic"> Anthropic</option>
             <option  value="Google">Google</option>
           </select>

          <label>Monthly Requests</label>
           <input type="number" placeholder="e.g. 100000"  value={monthlyRequests} onChange={(e)=> setMonthlyRequests(e.target.value)} required min="1"/>

           <label>Average Input Tokens</label>
           <input type="number" placeholder="e.g. 2000"  value={inputTokens} onChange={(e)=> setInputTokens(e.target.value)} required min="1"    step="1" />

           <label>Average Output Tokens</label>
           <input type="number" placeholder="e.g. 1000"  value={OutputTokens} onChange={(e) => setOutputTokens(e.target.value)} required min="1"    step="1"/>

              <label>Current Model</label>
          <select
            value={currentModel}
            onChange={(e) =>
              setCurrentModel(e.target.value)
            }
            required>
            <option value="" disabled>
              Select Model
            </option>

            {provider === "OpenAI" && (
              <>
                <option value="GPT-4o">GPT-4o</option>
                <option value="GPT-4o mini">
                  GPT-4o mini
                </option>
              </>
            )}

            {provider === "Anthropic" && (
              <option value="Claude Sonnet">
                Claude Sonnet
              </option>
            )}

            {provider === "Google" && (
              <option value="Gemini Flash">
                Gemini Flash
              </option>
            )}
          </select>

           <label>Current Monthly Cost ($)</label>
           <input type ="number" placeholder='e.g.500' value={monthlyCost} onChange={(e)=> setMonthlyCost(e.target.value)}  required  min="0" step="any"/>
             
              <label>Primary Use Case</label>
              <select value={useCase} onChange={(e) =>setUseCase(e.target.value)} required>
               <option value="" disabled>Select Use Case</option>
               <option>Chatgpt</option>
               <option>Content Generation</option>
               <option>Code Generation</option>
               <option>Data Analysis</option>
               <option>Customer Support</option>
               <option>Other</option>
              </select>
               
                <label>Describe Your AI Workload</label>
               <textarea placeholder='e.g. We process 100,000 Customer support requests every month...' rows={4} value={workloadDescription} onChange={(e)=> setworkloadDescription(e.target.value)} required minLength={10} maxLength={2000}/>
              <button type="submit" disabled={loading}>
            {loading
              ? "Analyzing..."
              : "Analyze My Workload"}
          </button>
         </form>

           {error && (
  <div className="error-message" role="alert">
    {error}
  </div>
)}
  
      {analysisResult && (
  <div className="result-card">
    <h2>LLM Cost Analysis Results</h2>

    <h3>
      Estimated Monthly Cost: $
      {analysisResult.estimatedMonthlyCost.toFixed(2)}
    </h3>

    <h3>AI Model Comparison</h3>

    <div className="comparison-table-wrapper">
      <table className="comparison-table">
        <thead>
          <tr>
            <th>Model</th>
            <th>Provider</th>
            <th>Monthly Cost</th>
            <th>Savings</th>
          </tr>
        </thead>

        <tbody>
          {analysisResult.modelComparison?.map(
            (item) => (
              <tr key={item.model}>
                <td>{item.model}</td>
                <td>{item.provider}</td>
                <td>${item.monthlyCost.toFixed(2)}</td>
                <td>${item.savings.toFixed(2)}</td>
              </tr>
            )
          )}
        </tbody>
      </table>
    </div>

    <h3  style={{ marginTop: "60px" }}>
      Monthly Cost Comparison Chart</h3>

<div style={{ width: "100%", height: 320 }}>
  <ResponsiveContainer width="100%" height="100%">
    <BarChart data={analysisResult.modelComparison ?? []}>
      <CartesianGrid strokeDasharray="3 3" />
      <XAxis dataKey="model" />
      <YAxis />
      <Tooltip formatter={(value) => `$${Number(value).toFixed(2)}`} />
      <Bar dataKey="monthlyCost" fill="#4f46e5" />
    </BarChart>
  </ResponsiveContainer>
</div>
{/*  */}
<h3 style={{ marginTop: "60px" }}>
  Monthly Savings Comparison Chart
</h3>

<div style={{ width: "100%", height: 320 }}>
  <ResponsiveContainer width="100%" height="100%">
    <BarChart data={analysisResult.modelComparison ?? []}>
      <CartesianGrid strokeDasharray="3 3" />
      <XAxis dataKey="model" />
      <YAxis />
      <Tooltip formatter={(value) => `$${Number(value).toFixed(2)}`} />
      <Bar dataKey="savings" fill="#16a34a" />
    </BarChart>
  </ResponsiveContainer>
</div>


{/*  */}
  </div>
)}

</section>
</div>
  );
}
export default App;



// import { useState } from "react";
// import "./App.css";

// type ModelComparison = {
//   model: string;
//   provider: string;
//   monthlyCost: number;
//   savings: number;
// };

// type AnalysisResult = {
//   success: boolean;
//   message: string;
//   estimatedMonthlyCost: number;
//   modelComparison: ModelComparison[];
// };

// function App() {
//   const [provider, setProvider] = useState("");
//   const [currentModel, setCurrentModel] = useState("");
//   const [monthlyRequests, setMonthlyRequests] = useState("");
//   const [inputTokens, setInputTokens] = useState("");
//   const [OutputTokens, setOutputTokens] = useState("");
//   const [monthlyCost, setMonthlyCost] = useState("");
//   const [useCase, setUseCase] = useState("");
//   const [workloadDescription, setWorkloadDescription] = useState("");

//   const [analysisResult, setAnalysisResult] =
//     useState<AnalysisResult | null>(null);

//   const [error, setError] = useState<string | null>(null);
//   const [loading, setLoading] = useState(false);

//   const handleSubmit = async (
//     e: React.SubmitEvent<HTMLFormElement>
//   ) => {
//     e.preventDefault();

//     const data = {
//       provider,
//       currentModel,
//       monthlyRequests,
//       inputTokens,
//       OutputTokens,
//       monthlyCost,
//       useCase,
//       workloadDescription,
//     };

//     // Clear previous results and errors
//     setError(null);
//     setAnalysisResult(null);
//     setLoading(true);

//     try {
//       const response = await fetch(
//         "http://localhost:5000/api/intake",
//         {
//           method: "POST",
//           headers: {
//             "Content-Type": "application/json",
//           },
//           body: JSON.stringify({
//             ...data,
//             description: workloadDescription,
//           }),
//         }
//       );

//       const result = await response.json();

//       if (!response.ok) {
//         throw new Error(
//           result.message || "Something went wrong"
//         );
//       }

//       setAnalysisResult(result);
//       console.log("Backend Response:", result);

//     } catch (err) {
//       setError(
//         err instanceof Error
//           ? err.message
//           : "Unable to connect to server"
//       );

//       console.error("Backend Error:", err);

//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="app">

//       {/* Navbar */}
//       <nav className="navbar">
//         <h2>LLM Cost Optimizer</h2>
//         <button type="button">Get Started</button>
//       </nav>

//       {/* Hero */}
//       <main className="hero">
//         <h1>
//           Reduce Your LLM Costs.
//           <br />
//           Optimize Your AI Spending.
//         </h1>

//         <p>
//           Analyze your AI workload, compare models
//           and discover smarter ways to save money.
//         </p>

//         <button type="button">
//           Analyze My Workload
//         </button>
//       </main>

//       {/* Workload Form */}
//       <section className="workload">
//         <h2>Analyze Your AI Workload</h2>

//         <form onSubmit={handleSubmit}>

//           <label>AI Provider</label>
//           <select
//             value={provider}
//             onChange={(e) => {
//               setProvider(e.target.value);
//               setCurrentModel("");
//             }}
//             required
//           >
//             <option value="" disabled>
//               Select Provider
//             </option>
//             <option value="OpenAI">OpenAI</option>
//             <option value="Anthropic">Anthropic</option>
//             <option value="Google">Google</option>
//           </select>

//           <label>Monthly Requests</label>
//           <input
//             type="number"
//             placeholder="e.g. 100000"
//             value={monthlyRequests}
//             onChange={(e) =>
//               setMonthlyRequests(e.target.value)
//             }
//             required
//             min="1"
//             step="1"
//           />

//           <label>Average Input Tokens</label>
//           <input
//             type="number"
//             placeholder="e.g. 2000"
//             value={inputTokens}
//             onChange={(e) =>
//               setInputTokens(e.target.value)
//             }
//             required
//             min="1"
//             step="1"
//           />

//           <label>Average Output Tokens</label>
//           <input
//             type="number"
//             placeholder="e.g. 1000"
//             value={OutputTokens}
//             onChange={(e) =>
//               setOutputTokens(e.target.value)
//             }
//             required
//             min="1"
//             step="1"
//           />

//           <label>Current Model</label>
//           <select
//             value={currentModel}
//             onChange={(e) =>
//               setCurrentModel(e.target.value)
//             }
//             required
//           >
//             <option value="" disabled>
//               Select Model
//             </option>

//             {provider === "OpenAI" && (
//               <>
//                 <option value="GPT-4o">GPT-4o</option>
//                 <option value="GPT-4o mini">
//                   GPT-4o mini
//                 </option>
//               </>
//             )}

//             {provider === "Anthropic" && (
//               <option value="Claude Sonnet">
//                 Claude Sonnet
//               </option>
//             )}

//             {provider === "Google" && (
//               <option value="Gemini Flash">
//                 Gemini Flash
//               </option>
//             )}
//           </select>

//           <label>Current Monthly Cost ($)</label>
//           <input
//             type="number"
//             placeholder="e.g. 500"
//             value={monthlyCost}
//             onChange={(e) =>
//               setMonthlyCost(e.target.value)
//             }
//             required
//             min="0"
//             step="any"
//           />

//           <label>Primary Use Case</label>
//           <select
//             value={useCase}
//             onChange={(e) =>
//               setUseCase(e.target.value)
//             }
//             required
//           >
//             <option value="" disabled>
//               Select Use Case
//             </option>
//             <option>Chatgpt</option>
//             <option>Content Generation</option>
//             <option>Code Generation</option>
//             <option>Data Analysis</option>
//             <option>Customer Support</option>
//             <option>Other</option>
//           </select>

//           <label>Describe Your AI Workload</label>
//           <textarea
//             placeholder="e.g. We process 100,000 customer support requests every month..."
//             rows={4}
//             value={workloadDescription}
//             onChange={(e) =>
//               setWorkloadDescription(e.target.value)
//             }
//             required
//             minLength={10}
//             maxLength={2000}
//           />

//           <button type="submit" disabled={loading}>
//             {loading
//               ? "Analyzing..."
//               : "Analyze My Workload"}
//           </button>
//         </form>

//         {/* Error Message */}
//         {error && (
//           <div className="error-message" role="alert">
//             {error}
//           </div>
//         )}

//         {/* Results Dashboard */}
//         {analysisResult && (
//           <div className="result-card">

//             <h2>LLM Cost Analysis Results</h2>

//             <h3>
//               Estimated Monthly Cost: $
//               {analysisResult.estimatedMonthlyCost.toFixed(2)}
//             </h3>

//             <h3>AI Model Comparison</h3>

//             <div className="comparison-table-wrapper">
//               <table className="comparison-table">

//                 <thead>
//                   <tr>
//                     <th>Model</th>
//                     <th>Provider</th>
//                     <th>Monthly Cost</th>
//                     <th>Savings</th>
//                   </tr>
//                 </thead>

//                 <tbody>
//                   {analysisResult.modelComparison?.map(
//                     (item) => (
//                       <tr key={item.model}>
//                         <td>{item.model}</td>
//                         <td>{item.provider}</td>
//                         <td>
//                           ${item.monthlyCost.toFixed(2)}
//                         </td>
//                         <td>
//                           ${item.savings.toFixed(2)}
//                         </td>
//                       </tr>
//                     )
//                   )}
//                 </tbody>

//               </table>
//             </div>

//           </div>
//         )}

//       </section>
//     </div>
//   );
// }

// export default App;