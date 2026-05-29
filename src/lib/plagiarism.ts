interface PlagiarismMatch {
  score: number;
  matchedWithId: string | null;
  matchedCode: string | null;
  details: Record<string, unknown>;
}

function normalizeCode(code: string): string {
  return code
    .replace(/\/\/.*/g, '')
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/\s+/g, ' ')
    .replace(/["'`].*?["'`]/g, '"str"')
    .replace(/\b\d+\b/g, '0')
    .trim()
    .toLowerCase();
}

function shingle(text: string, k = 5): Set<string> {
  const shingles = new Set<string>();
  for (let i = 0; i <= text.length - k; i++) {
    shingles.add(text.substring(i, i + k));
  }
  return shingles;
}

function jaccardSimilarity(a: Set<string>, b: Set<string>): number {
  if (a.size === 0 && b.size === 0) return 1;
  const intersection = new Set([...a].filter((x) => b.has(x)));
  const union = new Set([...a, ...b]);
  return intersection.size / union.size;
}

export function calculateSimilarity(code1: string, code2: string): number {
  const norm1 = normalizeCode(code1);
  const norm2 = normalizeCode(code2);
  const s1 = shingle(norm1);
  const s2 = shingle(norm2);
  return jaccardSimilarity(s1, s2);
}

export function detectPlagiarism(
  submissionCode: string,
  previousSubmissions: { id: string; code: string }[],
): PlagiarismMatch {
  const normalized = normalizeCode(submissionCode);
  let bestMatch: PlagiarismMatch = {
    score: 0,
    matchedWithId: null,
    matchedCode: null,
    details: {},
  };

  for (const prev of previousSubmissions) {
    const score = calculateSimilarity(normalized, normalizeCode(prev.code));
    if (score > bestMatch.score) {
      bestMatch = {
        score,
        matchedWithId: prev.id,
        matchedCode: prev.code.substring(0, 500),
        details: { normalizedLength: normalized.length },
      };
    }
  }

  return bestMatch;
}

export function analyzeSubmissionPatterns(submissions: { code: string; time: number }[]): {
  suspiciousPatterns: string[];
  score: number;
} {
  const patterns: string[] = [];
  let score = 0;

  if (submissions.length < 2) return { suspiciousPatterns: patterns, score };

  const timeDiffs: number[] = [];
  for (let i = 1; i < submissions.length; i++) {
    timeDiffs.push(submissions[i].time - submissions[i - 1].time);
  }

  const avgTimeDiff = timeDiffs.reduce((a, b) => a + b, 0) / timeDiffs.length;
  if (avgTimeDiff < 5000) {
    patterns.push('Very fast submissions suggest automated tooling');
    score += 0.3;
  }

  const similarities: number[] = [];
  for (let i = 1; i < submissions.length; i++) {
    similarities.push(calculateSimilarity(submissions[i - 1].code, submissions[i].code));
  }

  const avgSimilarity = similarities.reduce((a, b) => a + b, 0) / similarities.length;
  if (avgSimilarity > 0.9) {
    patterns.push('Nearly identical repeated submissions');
    score += 0.2;
  }

  if (submissions.some((s) => s.code.length > 10000)) {
    patterns.push('Unusually large code submission');
    score += 0.1;
  }

  return { suspiciousPatterns: patterns, score: Math.min(score, 1) };
}
