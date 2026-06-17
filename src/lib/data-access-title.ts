import { API_BASE } from './api-base';

export async function getAppTitle(): Promise<string> {
  const res = await fetch(`${API_BASE}/api/title`);
  if (!res.ok) throw new Error('Failed to fetch title');
  const data = (await res.json()) as { title: string };
  return data.title;
}
