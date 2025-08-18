// lib/api.ts
import { GlobalConfig } from '@/lib/config';
import { NextRequest, NextResponse } from 'next/server';

type FetchMethod = 'GET' | 'POST' | 'PUT' | 'DELETE';

interface ApiFetchOptions {
  method?: FetchMethod;
  request?: NextRequest;
  body?: any;
  headers?: Record<string, string>;
}

export class ApiError extends Error {
  public status: number;
  public data: any;

  constructor(message: string, status: number, data: any) {
    super(message);
    this.status = status;
    this.data = data;
  }
}

// lib/api.ts
export async function FetchRequest(
  path: string,
  { method = 'GET', request, body, headers = {} }: ApiFetchOptions = {}
) {
  let url = `${process.env.API_URL}${path}`;
  
  // Add query parameters from request.url if present
  if (request && request.url) {
    const originalUrl = new URL(request.url);
    const queryString = originalUrl.searchParams.toString();
    if (queryString) {
      const hasExistingParams = url.includes('?');
      url += hasExistingParams ? `&${queryString}` : `?${queryString}`;
    }
  }

  const fetchHeaders: Record<string, string> = {
    "Accept": "application/json",
    //"X-Based-Role": GlobalConfig.baseRole,
    ...headers,
  };

  // IMPORTANT: Ne pas définir Content-Type pour FormData
  // Laissez le navigateur le gérer automatiquement
  if (!(body instanceof FormData)) {
    fetchHeaders['Content-Type'] = 'application/json';
  }

  if (request) {
    const auth = request.headers.get('authorization');
    if (auth) fetchHeaders['Authorization'] = auth;
  }

//   if (request && !fetchHeaders['Authorization']) {
//     const auth = request.headers.get('authorization');
//   if (auth) fetchHeaders['Authorization'] = auth;
// }


  const res = await fetch(url, {
    method,
    headers: fetchHeaders,
    body: body instanceof FormData ? body : (body ? JSON.stringify(body) : undefined),
  });

  // Gestion centralisée du 204 No Content
  if (res.status === 204) {
    return { status: res.status, data: null };
  }

  // Vérifier si la réponse contient du JSON
  const contentType = res.headers.get('content-type') || '';
  const isJson = contentType.includes('application/json');

  // Parser JSON seulement si présent
  let data = null;
  if (isJson) {
    try {
      data = await res.json();
    } catch {
      data = null;
    }
  }

  // Gestion des erreurs HTTP
  if (!res.ok) {
    throw new ApiError(
      data?.message || `Erreur API ${res.status}`,
      res.status,
      data
    );
  }

  return { status: res.status, data };
}

export function HandleApiError(error: unknown) {
  if (error instanceof ApiError) {
    return NextResponse.json(
      { error: error.data || error.message },
      { status: error.status }
    );
  }
  return NextResponse.json(
    { error: 'Erreur serveur inconnue' },
    { status: 500 }
  );
}
