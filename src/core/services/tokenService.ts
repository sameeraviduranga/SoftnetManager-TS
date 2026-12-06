
const ACCESS_TOKEN = "accessToken";
const REFRESH_TOKEN = "refreshToken"

export const tokenService = {
    getAccessToken(): string | null {
        return localStorage.getItem(ACCESS_TOKEN);
    },
    getRefreshToken(): string | null {
        return localStorage.getItem(REFRESH_TOKEN);
    },
    setTokens(accessToken: string, refreshToken: string):void {
        localStorage.setItem(ACCESS_TOKEN, accessToken);
        localStorage.setItem(REFRESH_TOKEN, refreshToken);
    },

    clearTokens():void {
        localStorage.removeItem(ACCESS_TOKEN);
        localStorage.removeItem(REFRESH_TOKEN);
    }
}

