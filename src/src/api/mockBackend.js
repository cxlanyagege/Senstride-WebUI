const mockUsers = JSON.parse(localStorage.getItem('mock-users')) || [];
const mockUserProfiles = JSON.parse(localStorage.getItem('mock-user-profiles')) || {
    'isabella@gmail.com': {
        fullName: "Isabella",
        email: "isabella@gmail.com",
        role: "patient"
    },
    'doctor@example.com': {
        fullName: "Doctor Example",
        email: "doctor@example.com",
        role: "clinician"
    },
    'admin@example.com': {
        fullName: "Admin User",
        email: "admin@example.com",
        role: "admin"
    }
};

// Initialize mock users if not already set
if (!localStorage.getItem('mock-user-profiles')) {
    localStorage.setItem('mock-user-profiles', JSON.stringify(mockUserProfiles));
}

export function mockRegister(data) {
    const { email, password, role, name } = data;
    const existingUser = mockUsers.find(user => user.email === email);    
    
    if (existingUser) {
        return Promise.reject({
            response: {
                status: 400,
                data: { message: "User already exists" }
            }
        });
    }
    
    // Add user to mock users
    mockUsers.push({ email, password, role });
    localStorage.setItem('mock-users', JSON.stringify(mockUsers));
    
    // Create user profile if it doesn't exist
    if (!mockUserProfiles[email]) {
        mockUserProfiles[email] = {
            fullName: name || email.split('@')[0] || "New User",
            email: email,
            role: role || "patient"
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
    const { email, password, username } = data;

    let userEmail = email;
    if (!email && username) {
        userEmail = `${username}@example.com`;
    }
    
    const user = mockUsers.find(user => 
        (user.email === userEmail || user.email.split('@')[0] === username) && 
        user.password === password
    );
    
    const defaultUsers = [
        { email: 'test@example.com', password: 'password', role: 'patient' },
        { email: 'doctor@example.com', password: 'password', role: 'clinician' },
        { email: 'admin@example.com', password: 'password', role: 'admin' }
    ];
    
    const defaultUser = defaultUsers.find(user => 
        (user.email === userEmail || 
         (username && user.email.split('@')[0] === username)) && 
        user.password === password
    );
    
    if (user || defaultUser) {
        const matchedUser = user || defaultUser;
        const userRole = matchedUser.role || "patient";
        
        return Promise.resolve({
            data: {
                message: "Login successful",
                token: "mock-jwt-token-987654321",
                userRole: userRole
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

// Get personal user profile
export function mockGetUserProfile(email = 'isabella@gmail.com') {
    return new Promise((resolve, reject) => {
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
    });
}

// Update user profile
export function mockUpdateUserProfile(email, profileData) {
    return new Promise((resolve, reject) => {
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
    });
}