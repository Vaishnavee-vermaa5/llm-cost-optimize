
export function calculateMonthlyCost(
  monthlyRequests: number,
  inputTokens: number,
  outputTokens: number,
  inputPrice: number,
  outputPrice: number
) {
  const totalInputTokens = monthlyRequests * inputTokens;
  const totalOutputTokens = monthlyRequests * outputTokens;

  const inputCost = (totalInputTokens / 1_000_000) * inputPrice;
  const outputCost = (totalOutputTokens / 1_000_000) * outputPrice;

  return Number((inputCost + outputCost).toFixed(2));
}
