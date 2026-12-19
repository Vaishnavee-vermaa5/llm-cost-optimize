import { useState } from 'react'
import './App.css'

function App() {
    const [provider , setProvider] = useState('')
    const [monthlyRequests , setMonthlyRequests] = useState ('')
    const [inputTokens, setInputTokens] = useState('')
    const [OutputTokens , setOutputTokens] = useState ('')
    const [monthlyCost , setMonthlyCost] = useState('')
    const [useCase , setUseCase] = useState('')
    const [workloadDescription, setworkloadDescription] = useState ('')
    const [formData , setFormData] = useState<object | null>(null)
    const [currentModel, setCurrentModel] = useState('')
     
     const handleSubmit = (e:React.FormEvent<HTMLFormElement>) =>{

      e.preventDefault()

       const data ={
        provider,
        currentModel,
        monthlyRequests,
        inputTokens,
        OutputTokens,
        monthlyCost,
        useCase,
        workloadDescription,
       }
       setFormData(data)
       console.log(data)
   
      console.log({
        monthlyRequests,
        inputTokens,
        OutputTokens,
        monthlyCost,
        useCase,
        workloadDescription,
      })
     }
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
          <select value={provider} onChange={(e)=>setProvider(e.target.value)}  required>
            <option>Select Provider</option>
            <option>OpenAI</option>
            <option>Anthropic</option>
            <option>Google</option>
          </select>

          <label>Monthly Requests</label>
          <input type="number" placeholder="e.g. 100000"  value={monthlyRequests} onChange={(e)=> setMonthlyRequests(e.target.value)} required min="1"/>

          <label>Average Input Tokens</label>
          <input type="number" placeholder="e.g. 2000"  value={inputTokens} onChange={(e)=> setInputTokens(e.target.value)} required min="0" />

          <label>Average Output Tokens</label>
          <input type="number" placeholder="e.g. 1000"  value={OutputTokens} onChange={(e) => setOutputTokens(e.target.value)} required min="0"/>
          <label>Current Model</label>
          <select value={currentModel} onChange={(e)=>setCurrentModel(e.target.value)} required>
            <option>Select Model</option>
            <option>GPT-4o</option>
            <option>GPT-4o mini</option>
            <option>Claude Sonnet</option>
            <option>Gemini Flash</option>
          </select>


          <label>Current Monthly Cost ($)</label>
          <input type ="number" placeholder='e.g.500' value={monthlyCost} onChange={(e)=> setMonthlyCost(e.target.value)}  required min="0"/>
             
             <label>Primary Use Case</label>
             <select value={useCase} onChange={(e) =>setUseCase(e.target.value)} required>
              <option>Select Use Case</option>
              <option>Chatgpt</option>
              <option>Content Generation</option>
              <option>Code Generation</option>
              <option>Data Analysis</option>
              <option>Customer Support</option>
              <option>Other</option>
             </select>
               
               <label>Describe Your AI Workload</label>
               <textarea placeholder='e.g. We process 100,000 Customer support requests every month...' rows={4} value={workloadDescription} onChange={(e)=> setworkloadDescription(e.target.value)} required minLength={10}/>
          <button type="submit">Analyze  My Workload</button>
        </form>
        {formData && (
          <div className='result-card'>
            <h3>Workload Submitted Successfully!</h3>
            <p>Your workload detailes have been captured.</p>
            <pre>{JSON.stringify(formData,null, 2)}</pre>
           </div>
         )}
</section>
</div>
  )
}
export default App;

