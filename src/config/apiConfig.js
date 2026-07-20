export const API_CONFIG = {
    baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api/v1',
    timeout: 15000,
    headers: {
        'Content-Type': 'application/json',
    },
};

export const TOKEN_KEY = 'urban_nexus_token';
export const USER_KEY = 'urban_nexus_user';

export const ROLES = {
    SOCIETY_MANAGER: 'SOCIETY_MANAGER',
    SOCIETY_OWNER: 'SOCIETY_OWNER',
    RENTAL: 'RENTAL',
    SECURITY_GUARD: 'SECURITY_GUARD',
};