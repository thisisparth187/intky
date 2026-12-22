// Backend API client. Active only when VITE_API_URL is set (see .env.example);
// otherwise the app runs in labelled demo mode on localStorage seed data.
const API_URL = (import.meta.env.VITE_API_URL as string | undefined)?.replace(/\/$/, '');

export const apiEnabled = Boolean(API_URL);
const TOKEN_KEY = 'projectbridge_token';

export function getToken() {
  return localStorage.getItem(TOKEN_KEY);
}

async function request(path: string, body?: unknown) {
  const res = await fetch(`${API_URL}${path}`, {
    method: body ? 'POST' : 'GET',
    headers: {
      'Content-Type': 'application/json',
      ...(getToken() ? { Authorization: `Bearer ${getToken()}` } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.detail ?? `API error ${res.status}`);
  return data;
}

export async function apiRegister(payload: {
  name: string; email: string; password: string; role: string; organisation?: string;
}) {
  try {
    const data = await request('/auth/register', payload);
    localStorage.setItem(TOKEN_KEY, data.token);
    return data.user;
  } catch (e) {
    if (e instanceof Error && e.message.includes('already registered')) {
      const data = await request('/auth/login', { email: payload.email, password: payload.password });
      localStorage.setItem(TOKEN_KEY, data.token);
      return data.user;
    }
    throw e;
  }
}

export async function apiExtractProjectSkills(title: string, text: string) {
  return request('/extract/project-skills', { title, text });
}

export async function apiExtractStudentSkills(text: string) {
  return request('/extract/student-skills', { text });
}
