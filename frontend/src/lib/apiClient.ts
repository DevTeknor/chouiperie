import { apiUrl } from './api';

interface FetchOptions extends RequestInit {
    // Add any custom options here if needed in future
}

let isRefreshing = false;
let refreshSubscribers: ((success: boolean) => void)[] = [];

function onRefreshed(success: boolean) {
    refreshSubscribers.forEach((cb) => cb(success));
    refreshSubscribers = [];
}

function addRefreshSubscriber(cb: (success: boolean) => void) {
    refreshSubscribers.push(cb);
}

/**
 * Wrapper around fetch that handles 401 Unauthorized by attempting to refresh the token.
 */
export const fetchWithAuth = async (url: string, options: FetchOptions = {}): Promise<Response> => {
    // Ensure credentials are included (for cookies)
    // Check if body is FormData to avoid overwriting Content-Type
    const isFormData = options.body instanceof FormData;

    const defaultOptions: FetchOptions = {
        credentials: 'include',
        headers: {
            // Only set Content-Type to JSON if NOT FormData
            ...(!isFormData && { 'Content-Type': 'application/json' }),
            ...options.headers,
        },
    };

    const mergedOptions = { ...defaultOptions, ...options };
    
    // First attempt
    let response = await fetch(url, mergedOptions);

    // If unauthorized, try to refresh
    if (response.status === 401) {
        if (isRefreshing) {
            // If already refreshing, wait for it to finish
            return new Promise((resolve) => {
                addRefreshSubscriber((success) => {
                    if (success) {
                        // Retry original request
                        resolve(fetch(url, mergedOptions));
                    } else {
                        // Refresh failed, return original 401
                        resolve(response); 
                    }
                });
            });
        }

        isRefreshing = true;

        try {
            // Call refresh endpoint
            // Note: We use basic fetch here to avoid infinite loop
            const refreshRes = await fetch(apiUrl('/api/auth/refresh'), {
                method: 'POST',
                credentials: 'include',
            });

            if (refreshRes.ok) {
                isRefreshing = false;
                onRefreshed(true);
                // Retry original request
                return await fetch(url, mergedOptions);
            } else {
                isRefreshing = false;
                onRefreshed(false);
                // Optionally redirect to login or let the caller handle the 401
                return response;
            }
        } catch (error) {
            isRefreshing = false;
            onRefreshed(false);
            return response;
        }
    }

    return response;
};
