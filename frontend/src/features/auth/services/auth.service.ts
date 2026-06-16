import { apiRequest } from "../../../lib/client";
import type { AuthResponse } from "../types/auth.types";

export async function loginUser(email: string, password: string): Promise<AuthResponse> {
    return await apiRequest<AuthResponse>('/api/auth/login', {
        method: 'POST',
        body: JSON.stringify({ email, password }),
    });
}

export async function registerUser(email: string, password: string): Promise<AuthResponse> {
    return await apiRequest<AuthResponse>('/api/auth/register', {
        method: 'POST',
        body: JSON.stringify({ email, password }),
    });
}