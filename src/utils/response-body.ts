import { APIResponse } from '@playwright/test';

export type ParsedResponseBody =
  | { kind: 'empty'; rawText: ''; json: null }
  | { kind: 'json'; rawText: string; json: unknown }
  | { kind: 'text'; rawText: string; json: null };

export async function readResponseBodySafely(
  response: APIResponse
): Promise<ParsedResponseBody> {
  const rawText = await response.text();

  if (rawText.trim().length === 0) {
    return { kind: 'empty', rawText: '', json: null };
  }

  const contentType = (response.headers()['content-type'] ?? '').toLowerCase();
  const looksLikeJson =
    contentType.includes('application/json') || contentType.includes('+json');

  try {
    const json: unknown = JSON.parse(rawText);
    return { kind: 'json', rawText, json };
  } catch {
    // Si el servidor devolvió HTML/texto (o JSON malformado), no perdemos el cuerpo original.
    if (looksLikeJson) {
      return { kind: 'text', rawText, json: null };
    }
    return { kind: 'text', rawText, json: null };
  }
}
