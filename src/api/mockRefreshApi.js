export const mockRefreshApi = () => {
    return new Promise.resolve({
        user: {
            id: 1,
            email: "admin@gmail.com",
            password: "123456",
        },
        accessToken: "jwt_new",
    });
};