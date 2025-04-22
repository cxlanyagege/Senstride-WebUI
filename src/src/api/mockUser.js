export const getUserProfile = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        fullName: "Isabella",
        role: "Retired; Grandma",
        ageGroup: "60+",
        location: "Melbourne, Australia, Boxhill",
        techProficiency: "Low",
        preferredCommunication: "Email",
        informationSources: "News Sites, Blogs",
        toolsUsed: "None",
      });
    }, 0); 
  });
};