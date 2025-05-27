const mockUsers = JSON.parse(localStorage.getItem('mock-users')) || [];

// 用户详细资料
const mockUserProfiles = JSON.parse(localStorage.getItem('mock-user-profiles')) || {
    'isabella@gmail.com': {
        fullName: "Isabella",
        birthday: "1965-05-15",
        email: "isabella@gmail.com",
        role: "patient"
    },
    'doctor@example.com': {
        fullName: "Doctor Example",
        birthday: "1975-03-20",
        email: "doctor@example.com",
        role: "clinician"
    },
    'admin@example.com': {
        fullName: "Admin User",
        birthday: "1980-01-10",
        email: "admin@example.com",
        role: "admin"
    }
};

// 初始化存储用户详细资料
if (!localStorage.getItem('mock-user-profiles')) {
    localStorage.setItem('mock-user-profiles', JSON.stringify(mockUserProfiles));
}

export function mockRegister(data) {
    const { email, password, role } = data;
    const existingUser = mockUsers.find(user => user.email === email);    if (existingUser) {
        return Promise.reject({
            response: {
                status: 400,
                data: { message: "User already exists" }
            }
        });
    }
    mockUsers.push({ email, password, role });
    localStorage.setItem('mock-users', JSON.stringify(mockUsers));
      // 创建新用户的个人资料
    if (!mockUserProfiles[email]) {
        mockUserProfiles[email] = {
            fullName: data.fullName || data.name || email.split('@')[0] || "New User",
            birthday: data.birthday || data.dateOfBirth || "1960-01-01",
            email: email,
            role: role || "patient" // 默认为patient角色
        };
        localStorage.setItem('mock-user-profiles', JSON.stringify(mockUserProfiles));
    }
    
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
        // 获取用户角色
        const userProfile = mockUserProfiles[email] || { role: "patient" };
        
        return Promise.resolve({
            data: {
                message: "Login successful",
                token: "mock-jwt-token-987654321",
                userRole: userProfile.role // 返回用户角色
            }
        });
    } else {
        return Promise.reject({
            response: {
                status: 401,
                data: { message: "Invalid credentials" }
            }        });
    }
}

// 获取用户个人资料
export function mockGetUserProfile(email = 'isabella@gmail.com') {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const profiles = JSON.parse(localStorage.getItem('mock-user-profiles')) || mockUserProfiles;
            const userProfile = profiles[email];
            
            if (userProfile) {
                resolve(userProfile);
            } else {
                reject({
                    response: {
                        status: 404,
                        data: { message: "User profile not found" }
                    }
                });
            }
        }, 300); // 添加300ms延迟模拟网络请求
    });
}

// 更新用户个人资料
export function mockUpdateUserProfile(email, profileData) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const profiles = JSON.parse(localStorage.getItem('mock-user-profiles')) || mockUserProfiles;
            
            if (profiles[email]) {
                profiles[email] = { ...profiles[email], ...profileData };
                localStorage.setItem('mock-user-profiles', JSON.stringify(profiles));
                resolve(profiles[email]);
            } else {
                reject({
                    response: {
                        status: 404,
                        data: { message: "User profile not found" }
                    }
                });
            }
        }, 300);
    });
}