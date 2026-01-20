import { fetchWithAuth } from '@/lib/apiClient';

export const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:5000';

type FetchOptions = RequestInit & {
    json?: any;
    token?: string; // Optional access token
};

export async function apiClient<T>(endpoint: string, options: FetchOptions = {}): Promise<T> {
    const { json, token, headers, ...customConfig } = options;

    const isFormData = customConfig.body instanceof FormData;

    const config: RequestInit = {
        method: options.method || 'GET',
        headers: {
            // Only set Content-Type to JSON if NOT FormData
            ...(!isFormData && { 'Content-Type': 'application/json' }),
            ...(token ? { Authorization: `Bearer ${token}` } : {}),
            ...(headers as Record<string, string>),
        },
        ...customConfig,
        credentials: 'include',
    };

    if (json) {
        config.body = JSON.stringify(json);
        // Ensure JSON header is set if json option is used
        (config.headers as Record<string, string>)['Content-Type'] = 'application/json';
    }

    const fullUrl = `${API_BASE_URL}${endpoint}`;
    // console.log(`[API] Fetching: ${fullUrl}`);
    
    // Use fetchWithAuth wrapper to handle 401 refresh logic
    const response = await fetchWithAuth(fullUrl, config);
    
    let data;
    try {
        const text = await response.text();
        data = text ? JSON.parse(text) : {};
    } catch {
        // If JSON parse fails, store the raw text as message
        data = { message: response.statusText };
    }

    if (!response.ok) {
        throw new Error(data.error || data.message || `Erreur ${response.status}: Une erreur est survenue`);
    }

    return data as T;
}
