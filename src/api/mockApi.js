const users = [
  {
    id: 1,
    email: "admin@gmail.com",
    password: "123456",
    role: "admin",
  },
  {
    id: 2,
    email: "preethi@gmail.com",
    password: "123456",
    role: "manager",
  },
  {
    id: 3,
    email: "krithvi@gmail.com",
    password: "123456",
    role: "employee",
  },
];

export const loginApi = (email, password) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const user = users.find(
        (user) => user.email === email && user.password === password,
      );

      if (user) {
        resolve({ user, accessToken: "jwt_" + Date.now() });
      } else {
        reject("Invalid Credentials");
      }
    }, 1000);
  });
};
