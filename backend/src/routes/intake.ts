import { calculateMonthlyCost } from "../services/CostCalculator";
import { analyzeWorkload } from "../services/ai.service";
import { Router } from "express";
import { modelPricing } from "../data/modelPricing";



const router = Router()


router.post("/",async (req, res) => {
  const { description } = req.body

  // 1. Empty input check
  if (!description) {
    return res.status(400).json({
     success: false,
      message: "Description is required",
    });
  }

  // 2. Data type check
  if (typeof description !== "string") {
    return res.status(400).json({
      success:false,
      message: "Description must be text",
    });
  }

  const cleanDescription = description.trim();

  // 3. Empty spaces check
  if (cleanDescription.length === 0) {
    return res.status(400).json({
        success:false,
      message: "Description cannot be empty",
    });
  }

  // 4. Minimum length check
  if (cleanDescription.length < 10) {
    return res.status(400).json({
      success: false,
      message: "Description must be at least 10 characters",
    });
  }

//5. Maximum length check 
  if (cleanDescription.length >2000) {
    return res.status(400).json({
      success: false,
      message: "Description cannot exceed 2000 characters",
    });
  }

  const { provider } = req.body;

const allowedProviders = ["OpenAI", "Anthropic", "Google"];

if (
  typeof provider !== "string" ||
  !allowedProviders.includes(provider)
) {
  return res.status(400).json({
    success: false,
    message: "Please select a valid AI provider",
  });
}
const { currentModel } = req.body;

const allowedModels = [
  "GPT-4o",
  "GPT-4o mini",
  "Claude Sonnet",
  "Gemini Flash"
];

if (
  typeof currentModel !== "string" ||
  !allowedModels.includes(currentModel)
) {
  return res.status(400).json({
    success: false,
    message: "Please select a valid AI model"
  });
}

// Monthly Requests validation
const { monthlyRequests } = req.body;
console.log("MONTHLY VALIDATION HIT:", monthlyRequests);

if (
  monthlyRequests === undefined ||
  monthlyRequests === null ||
  monthlyRequests === "" ||
  (typeof monthlyRequests !== "string" &&
    typeof monthlyRequests !== "number") ||
  (typeof monthlyRequests === "string" &&
    monthlyRequests.trim() === "") ||
  !Number.isSafeInteger(Number(monthlyRequests)) ||
  Number(monthlyRequests) <= 0
) {
  return res.status(400).json({
    success: false,
    message: "Monthly Requests must be a positive whole number",
  });
}
// Input Tokens validation
const { inputTokens } = req.body;

if (
  inputTokens === undefined ||
  inputTokens === null ||
  inputTokens === "" ||
  (typeof inputTokens !== "string" &&
    typeof inputTokens !== "number") ||
  (typeof inputTokens === "string" &&
    inputTokens.trim() === "") ||
  !Number.isSafeInteger(Number(inputTokens)) ||
  Number(inputTokens) <= 0
) {
  return res.status(400).json({
    success: false,
    message: "Input Tokens must be a positive whole number",
  });
}

// Output Tokens validation
const { OutputTokens } = req.body;

if (
  OutputTokens === undefined ||
  OutputTokens === null ||
  OutputTokens === "" ||
  (typeof OutputTokens !== "string" &&
    typeof OutputTokens !== "number") ||
  (typeof OutputTokens === "string" &&
    OutputTokens.trim() === "") ||
  !Number.isSafeInteger(Number(OutputTokens)) ||
  Number(OutputTokens) <= 0
) {
  return res.status(400).json({
    success: false,
    message: "Output Tokens must be a positive whole number",
  });
}

// Monthly Cost validation
const { monthlyCost } = req.body;

if (
  monthlyCost === undefined ||
  monthlyCost === null ||
  monthlyCost === "" ||
  (typeof monthlyCost !== "string" &&
    typeof monthlyCost !== "number") ||
  (typeof monthlyCost === "string" &&
    monthlyCost.trim() === "") ||
  !Number.isFinite(Number(monthlyCost)) ||
  Number(monthlyCost) < 0
) {
  return res.status(400).json({
    success: false,
    message: "Monthly Cost must be a valid non-negative number",
  });
}
// Use Case validation
const { useCase } = req.body;

if (
  typeof useCase !== "string" ||
  useCase.trim().length === 0
) {
  return res.status(400).json({
    success: false,
    message: "Please select a valid use case",
  });
}

// Cost calculation

// Automatic Model Pricing
const selectedModel =
  modelPricing[currentModel as keyof typeof modelPricing];

if (!selectedModel || selectedModel.provider !== provider) {
  return res.status(400).json({
    success: false,
    message: "Invalid provider and model combination",
  });
}

// Cost calculation
const estimatedCost = calculateMonthlyCost(
  Number(monthlyRequests),
  Number(inputTokens),
  Number(OutputTokens),
  selectedModel.inputPrice,
  selectedModel.outputPrice
);

// Compare all AI models
const modelComparison = Object.entries(modelPricing).map(
  ([modelName, pricing]) => {
    const monthlyCost = calculateMonthlyCost(
      Number(monthlyRequests),
      Number(inputTokens),
      Number(OutputTokens),
      pricing.inputPrice,
      pricing.outputPrice
    );

    return {
      model: modelName,
      provider: pricing.provider,
      monthlyCost,
      savings: Math.max(0, Number((estimatedCost - monthlyCost).toFixed(2)))
    };
  }
);

// Sort models by lowest monthly cost
modelComparison.sort((a, b) => a.monthlyCost - b.monthlyCost);


let aiAnalysis = null;

try {
  aiAnalysis = await analyzeWorkload(cleanDescription);
} catch (error) {
  console.error("AI analysis failed:", error);
}



// Success response
return res.status(200).json({
  success: true,
  message: "Intake validation successful",
  description: cleanDescription,
  estimatedMonthlyCost: estimatedCost,
   modelComparison: modelComparison,
   aiAnalysis: aiAnalysis,
});
});

export default router