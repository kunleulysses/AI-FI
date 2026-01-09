import axios from 'axios';
export class KeycloakAdminClient {
    constructor(config) {
        this.accessToken = null;
        this.tokenExpiry = 0;
        this.config = config;
    }
    setRealm(realmName) {
        this.config = { ...this.config, realm: realmName };
    }
    async getAdminToken() {
        if (this.accessToken && Date.now() < this.tokenExpiry) {
            return this.accessToken;
        }
        try {
            const response = await axios.post(`${this.config.serverUrl}/realms/master/protocol/openid-connect/token`, new URLSearchParams({
                grant_type: 'password',
                client_id: 'admin-cli',
                username: this.config.adminUsername,
                password: this.config.adminPassword,
            }), {
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded',
                },
            });
            this.accessToken = response.data.access_token;
            this.tokenExpiry = Date.now() + (response.data.expires_in - 30) * 1000; // 30s buffer
            return this.accessToken;
        }
        catch (error) {
            console.error('Failed to get admin token:', error);
            throw new Error('Failed to authenticate with Keycloak admin');
        }
    }
    async makeRequest(method, path, data) {
        const token = await this.getAdminToken();
        try {
            const response = await axios({
                method,
                url: `${this.config.serverUrl}/admin/realms/${this.config.realm}${path}`,
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json',
                },
                data,
            });
            return response.data;
        }
        catch (error) {
            console.error(`Keycloak API error (${method} ${path}):`, error.response?.data || error.message);
            throw error;
        }
    }
    // Realm Management
    async createRealm(realmName) {
        const realmConfig = {
            realm: realmName,
            enabled: true,
            displayName: 'Featherweight Journal',
            displayNameHtml: '<strong>Featherweight Journal</strong>',
            registrationAllowed: true,
            registrationEmailAsUsername: true,
            rememberMe: true,
            verifyEmail: true,
            loginWithEmailAllowed: true,
            duplicateEmailsAllowed: false,
            resetPasswordAllowed: true,
            editUsernameAllowed: false,
            bruteForceProtected: true,
            permanentLockout: false,
            maxFailureWaitSeconds: 900,
            minimumQuickLoginWaitSeconds: 60,
            waitIncrementSeconds: 60,
            quickLoginCheckMilliSeconds: 1000,
            maxDeltaTimeSeconds: 43200,
            failureFactor: 30,
            requiredCredentials: ['password'],
            passwordPolicy: 'hashIterations(27500) and length(8) and notUsername',
            otpPolicyType: 'totp',
            otpPolicyAlgorithm: 'HmacSHA1',
            otpPolicyInitialCounter: 0,
            otpPolicyDigits: 6,
            otpPolicyLookAheadWindow: 1,
            otpPolicyPeriod: 30,
            sslRequired: 'external',
            attributes: {
                frontendUrl: process.env.KEYCLOAK_FRONTEND_URL || '',
            },
        };
        try {
            await axios.post(`${this.config.serverUrl}/admin/realms`, realmConfig, {
                headers: {
                    'Authorization': `Bearer ${await this.getAdminToken()}`,
                    'Content-Type': 'application/json',
                },
            });
        }
        catch (error) {
            if (error.response?.status !== 409) { // Realm already exists
                throw error;
            }
        }
    }
    // User Management
    async createUser(user) {
        const response = await this.makeRequest('POST', '/users', user);
        const location = response.headers?.location;
        return location ? location.split('/').pop() : '';
    }
    async getUser(userId) {
        try {
            return await this.makeRequest('GET', `/users/${userId}`);
        }
        catch (error) {
            if (error.response?.status === 404) {
                return null;
            }
            throw error;
        }
    }
    async getUserByEmail(email) {
        const users = await this.makeRequest('GET', `/users?email=${encodeURIComponent(email)}`);
        return users.length > 0 ? users[0] : null;
    }
    async updateUser(userId, user) {
        await this.makeRequest('PUT', `/users/${userId}`, user);
    }
    async deleteUser(userId) {
        await this.makeRequest('DELETE', `/users/${userId}`);
    }
    async setUserPassword(userId, password, temporary = false) {
        await this.makeRequest('PUT', `/users/${userId}/reset-password`, {
            type: 'password',
            value: password,
            temporary,
        });
    }
    // Role Management
    async createRealmRole(role) {
        await this.makeRequest('POST', '/roles', role);
    }
    async getRealmRoles() {
        return await this.makeRequest('GET', '/roles');
    }
    async assignRealmRoleToUser(userId, roleName) {
        const role = await this.makeRequest('GET', `/roles/${roleName}`);
        await this.makeRequest('POST', `/users/${userId}/role-mappings/realm`, [role]);
    }
    async removeRealmRoleFromUser(userId, roleName) {
        const role = await this.makeRequest('GET', `/roles/${roleName}`);
        await this.makeRequest('DELETE', `/users/${userId}/role-mappings/realm`, [role]);
    }
    async getUserRealmRoles(userId) {
        return await this.makeRequest('GET', `/users/${userId}/role-mappings/realm`);
    }
    // Client Management
    async createClient(client) {
        const response = await this.makeRequest('POST', '/clients', client);
        const location = response.headers?.location;
        return location ? location.split('/').pop() : '';
    }
    async getClientByClientId(clientId) {
        const clients = await this.makeRequest('GET', `/clients?clientId=${encodeURIComponent(clientId)}`);
        return clients.length > 0 ? clients[0] : null;
    }
    // Custom project-level RBAC methods
    async assignProjectRole(userId, projectId, role) {
        const user = await this.getUser(userId);
        if (!user)
            throw new Error('User not found');
        const projectRoles = user.attributes?.projectRoles || [];
        const projects = user.attributes?.projects || [];
        const roleKey = `${projectId}:${role}`;
        if (!projectRoles.includes(roleKey)) {
            projectRoles.push(roleKey);
        }
        if (!projects.includes(projectId)) {
            projects.push(projectId);
        }
        await this.updateUser(userId, {
            attributes: {
                ...user.attributes,
                projectRoles,
                projects,
            },
        });
    }
    async removeProjectRole(userId, projectId, role) {
        const user = await this.getUser(userId);
        if (!user)
            throw new Error('User not found');
        const projectRoles = user.attributes?.projectRoles || [];
        const roleKey = `${projectId}:${role}`;
        const updatedRoles = projectRoles.filter(r => r !== roleKey);
        const remainingProjectRoles = updatedRoles.filter(r => r.startsWith(`${projectId}:`));
        const projects = user.attributes?.projects || [];
        const updatedProjects = remainingProjectRoles.length > 0
            ? projects
            : projects.filter(p => p !== projectId);
        await this.updateUser(userId, {
            attributes: {
                ...user.attributes,
                projectRoles: updatedRoles,
                projects: updatedProjects,
            },
        });
    }
    async getUserProjectRoles(userId, projectId) {
        const user = await this.getUser(userId);
        if (!user)
            return [];
        const projectRoles = user.attributes?.projectRoles || [];
        if (projectId) {
            return projectRoles
                .filter(role => role.startsWith(`${projectId}:`))
                .map(role => role.split(':')[1]);
        }
        return projectRoles;
    }
}
