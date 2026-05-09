export const getToken = () => localStorage.getItem("taskpilot_token");
export const setToken = (token: string) => localStorage.setItem("taskpilot_token", token);
export const removeToken = () => localStorage.removeItem("taskpilot_token");
