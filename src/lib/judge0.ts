import axios from 'axios';

const JUDGE0_URL = process.env.JUDGE0_API_URL || 'http://localhost:2358';
const JUDGE0_API_KEY = process.env.JUDGE0_API_KEY || '';

const client = axios.create({
  baseURL: JUDGE0_URL,
  headers: {
    'X-Auth-Token': JUDGE0_API_KEY,
    'Content-Type': 'application/json',
  },
  timeout: 30000,
});

export const LANGUAGE_IDS: Record<string, number> = {
  javascript: 63,
  python: 71,
  java: 62,
  cpp: 54,
  c: 50,
  csharp: 51,
  ruby: 72,
  go: 60,
  rust: 73,
  typescript: 74,
  swift: 83,
  kotlin: 78,
  php: 68,
  scala: 81,
  r: 80,
  dart: 90,
};

export interface Judge0Submission {
  source_code: string;
  language_id: number;
  stdin?: string;
  expected_output?: string;
  cpu_time_limit?: number;
  memory_limit?: number;
  callback_url?: string;
}

export interface Judge0Result {
  stdout: string | null;
  stderr: string | null;
  compile_output: string | null;
  message: string | null;
  time: string | null;
  memory: number | null;
  status: {
    id: number;
    description: string;
  };
}

export async function createSubmission(
  submission: Judge0Submission,
  wait = false,
): Promise<string> {
  const { data } = await client.post('/submissions', submission, {
    params: { base64_encoded: 'false', wait },
  });
  return data.token;
}

export async function getSubmission(token: string): Promise<Judge0Result> {
  const { data } = await client.get(`/submissions/${token}`, {
    params: { base64_encoded: 'false', fields: 'stdout,stderr,compile_output,message,time,memory,status' },
  });
  return data;
}

export async function executeCode(
  code: string,
  language: string,
  stdin = '',
  expectedOutput?: string,
): Promise<Judge0Result> {
  const langId = LANGUAGE_IDS[language.toLowerCase()];
  if (!langId) throw new Error(`Unsupported language: ${language}`);

  const token = await createSubmission({
    source_code: code,
    language_id: langId,
    stdin,
    expected_output: expectedOutput,
  });

  await new Promise((resolve) => setTimeout(resolve, 2000));

  let result = await getSubmission(token);
  let attempts = 0;
  while (result.status.id <= 2 && attempts < 20) {
    await new Promise((resolve) => setTimeout(resolve, 1000));
    result = await getSubmission(token);
    attempts++;
  }

  return result;
}

export async function batchExecute(
  code: string,
  language: string,
  testCases: { input: string; expectedOutput: string }[],
): Promise<Judge0Result[]> {
  const langId = LANGUAGE_IDS[language.toLowerCase()];
  if (!langId) throw new Error(`Unsupported language: ${language}`);

  const tokens = await Promise.all(
    testCases.map((tc) =>
      createSubmission({
        source_code: code,
        language_id: langId,
        stdin: tc.input,
        expected_output: tc.expectedOutput,
      }),
    ),
  );

  await new Promise((resolve) => setTimeout(resolve, 3000));

  const results: Judge0Result[] = [];
  for (const token of tokens) {
    let result = await getSubmission(token);
    let attempts = 0;
    while (result.status.id <= 2 && attempts < 20) {
      await new Promise((resolve) => setTimeout(resolve, 1000));
      result = await getSubmission(token);
      attempts++;
    }
    results.push(result);
  }

  return results;
}

export { client as judge0Client };
export default { createSubmission, getSubmission, executeCode, batchExecute, LANGUAGE_IDS };
