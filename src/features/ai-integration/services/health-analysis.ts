import { HealthAnalysisResult } from '../types/ai.types'

/**
 * High Cost: Boosting AI Credits
 * Analyzes a listing video/image for fish health issues.
 */
export async function analyzeVideo(videoUrl: string): Promise<HealthAnalysisResult & { isFraud: boolean; confidence: number }> {
  const res = await fetch('/api/ai/health-analysis', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ videoUrl }),
  })
  if (!res.ok) throw new Error('Health analysis failed')
  return res.json()
}
