export const logout = (navigate: any) => {
  localStorage.removeItem("user");
  navigate("/login");
};