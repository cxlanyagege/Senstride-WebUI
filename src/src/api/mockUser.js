export const getUserProfile = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        fullName: "Isabella",
        ageGroup: "60",
        email: "isabella@gmail.com",
      });
    }, 0); 
  });
};