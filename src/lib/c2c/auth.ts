export const CORRECT_PASSWORD = "granolaebola";

export const checkPassword = (password: string): boolean => {
  return password === CORRECT_PASSWORD;
};

export const setAuthenticated = (): void => {
  localStorage.setItem('c2c_auth', 'true');
  localStorage.setItem('c2c_auth_time', Date.now().toString());
};

export const isAuthenticated = (): boolean => {
  const auth = localStorage.getItem('c2c_auth');
  const authTime = localStorage.getItem('c2c_auth_time');
  
  if (!auth || !authTime) return false;
  
  // Session expires after 8 hours
  const eightHours = 8 * 60 * 60 * 1000;
  const timeSinceAuth = Date.now() - parseInt(authTime);
  
  if (timeSinceAuth > eightHours) {
    logout();
    return false;
  }
  
  return true;
};

export const logout = (): void => {
  localStorage.removeItem('c2c_auth');
  localStorage.removeItem('c2c_auth_time');
};
