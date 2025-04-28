const mockUsers = JSON.parse(localStorage.getItem('mock-users')) || [];

export function mockRegister(data) {
    const { email, password } = data;
    const existingUser = mockUsers.find(user => user.email === email);
    if (existingUser) {
        return Promise.reject({
            response: {
                status: 400,
                data: { message: "User already exists" }
            }
        });
    }
    mockUsers.push({ email, password });
    localStorage.setItem('mock-users', JSON.stringify(mockUsers));
    return Promise.resolve({
        data: {
            message: "Registration successful",
            token: "mock-jwt-token-123456789"
        }
    });
}

export function mockLogin(data) {
    const { email, password } = data;
    const user = mockUsers.find(user => user.email === email && user.password === password);
    if (user) {
        return Promise.resolve({
            data: {
                message: "Login successful",
                token: "mock-jwt-token-987654321"
            }
        });
    } else {
        return Promise.reject({
            response: {
                status: 401,
                data: { message: "Invalid credentials" }
            }
        });
    }
}