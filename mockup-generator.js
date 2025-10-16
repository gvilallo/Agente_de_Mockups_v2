// Interactive mockup generation system

class MockupGenerator {
    constructor() {
        this.templates = {
            dashboard: this.createDashboardTemplate,
            communication: this.createCommunicationTemplate,
            admin: this.createAdminTemplate,
            dataManagement: this.createDataManagementTemplate,
            userInterface: this.createUserInterfaceTemplate
        };
    }

    generateMockups(domain, requirements, count = 3) {
        const mockupTypes = new DomainKnowledge().getDomainMockupTypes(domain);
        const data = MockupDataGenerator.getMockupData(domain);
        const mockups = [];

        for (let i = 0; i < Math.min(count, mockupTypes.length); i++) {
            const mockup = this.createMockup(mockupTypes[i], domain, data, requirements);
            mockups.push(mockup);
        }

        return mockups;
    }

    createMockup(title, domain, data, requirements) {
        const template = this.selectTemplate(title);
        return template.call(this, title, domain, data, requirements);
    }

    selectTemplate(title) {
        if (title.includes('Dashboard') || title.includes('Analytics')) {
            return this.templates.dashboard;
        } else if (title.includes('Communication') || title.includes('Notification')) {
            return this.templates.communication;
        } else if (title.includes('Admin') || title.includes('Manager')) {
            return this.templates.admin;
        } else if (title.includes('Data') || title.includes('Records')) {
            return this.templates.dataManagement;
        } else {
            return this.templates.userInterface;
        }
    }

    createDashboardTemplate(title, domain, data, requirements) {
        return {
            title,
            type: 'dashboard',
            html: this.generateDashboardHTML(title, domain, data),
            interactions: ['Click on metrics cards to drill down', 'Hover over charts for details', 'Filter data by date range', 'Switch between different views']
        };
    }

    createCommunicationTemplate(title, domain, data, requirements) {
        return {
            title,
            type: 'communication',
            html: this.generateCommunicationHTML(title, domain, data),
            interactions: ['Send test messages', 'View conversation history', 'Manage contact lists', 'Set up automated responses']
        };
    }

    createAdminTemplate(title, domain, data, requirements) {
        return {
            title,
            type: 'admin',
            html: this.generateAdminHTML(title, domain, data),
            interactions: ['Manage user permissions', 'Configure system settings', 'View audit logs', 'Generate reports']
        };
    }

    createDataManagementTemplate(title, domain, data, requirements) {
        return {
            title,
            type: 'data',
            html: this.generateDataManagementHTML(title, domain, data),
            interactions: ['Add new records', 'Edit existing data', 'Search and filter', 'Export data']
        };
    }

    createUserInterfaceTemplate(title, domain, data, requirements) {
        return {
            title,
            type: 'interface',
            html: this.generateInterfaceHTML(title, domain, data),
            interactions: ['Navigate between sections', 'Fill out forms', 'Submit requests', 'View status updates']
        };
    }

    generateDashboardHTML(title, domain, data) {
        const analytics = data.analytics || [
            { metric: "Total Items", value: "156", change: "+8%", trend: "up" },
            { metric: "Active Users", value: "89", change: "+12%", trend: "up" },
            { metric: "Completion Rate", value: "94%", change: "+5%", trend: "up" },
            { metric: "Revenue", value: "$12,450", change: "-2%", trend: "down" }
        ];

        return `
        <div class="dashboard-container">
            <div class="dashboard-header">
                <h3>${title}</h3>
                <div class="dashboard-controls">
                    <select class="time-filter">
                        <option>Last 30 days</option>
                        <option>Last 90 days</option>
                        <option>Last year</option>
                    </select>
                    <button class="refresh-btn">↻ Refresh</button>
                </div>
            </div>
            
            <div class="metrics-grid">
                ${analytics.map(metric => `
                    <div class="metric-card ${metric.trend === 'up' ? 'trend-up' : 'trend-down'}">
                        <div class="metric-value">${metric.value}</div>
                        <div class="metric-label">${metric.metric}</div>
                        <div class="metric-change">${metric.change}</div>
                    </div>
                `).join('')}
            </div>
            
            <div class="dashboard-content">
                <div class="chart-section">
                    <h4>Performance Overview</h4>
                    <div class="chart-placeholder">
                        <div class="chart-bars">
                            <div class="bar" style="height: 60%"></div>
                            <div class="bar" style="height: 80%"></div>
                            <div class="bar" style="height: 45%"></div>
                            <div class="bar" style="height: 90%"></div>
                            <div class="bar" style="height: 70%"></div>
                            <div class="bar" style="height: 85%"></div>
                        </div>
                    </div>
                </div>
                
                <div class="activity-feed">
                    <h4>Recent Activity</h4>
                    <div class="activity-list">
                        <div class="activity-item">
                            <div class="activity-icon">📊</div>
                            <div class="activity-content">
                                <div class="activity-text">New report generated</div>
                                <div class="activity-time">2 minutes ago</div>
                            </div>
                        </div>
                        <div class="activity-item">
                            <div class="activity-icon">👤</div>
                            <div class="activity-content">
                                <div class="activity-text">User login detected</div>
                                <div class="activity-time">15 minutes ago</div>
                            </div>
                        </div>
                        <div class="activity-item">
                            <div class="activity-icon">⚙️</div>
                            <div class="activity-content">
                                <div class="activity-text">System update completed</div>
                                <div class="activity-time">1 hour ago</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        `;
    }

    generateCommunicationHTML(title, domain, data) {
        const messages = [
            { from: "System", subject: "Payment Reminder", time: "10:30 AM", status: "sent", content: "Your monthly payment is due in 3 days." },
            { from: "User", subject: "Maintenance Request", time: "09:15 AM", status: "received", content: "The elevator in building A is not working." },
            { from: "System", subject: "Appointment Confirmation", time: "Yesterday", status: "delivered", content: "Your appointment for Oct 25th is confirmed." }
        ];

        return `
        <div class="communication-container">
            <div class="comm-header">
                <h3>${title}</h3>
                <button class="new-message-btn">+ New Message</button>
            </div>
            
            <div class="comm-content">
                <div class="message-list">
                    ${messages.map((msg, index) => `
                        <div class="message-item ${msg.status}">
                            <div class="message-sender">${msg.from}</div>
                            <div class="message-subject">${msg.subject}</div>
                            <div class="message-time">${msg.time}</div>
                            <div class="message-preview">${msg.content}</div>
                        </div>
                    `).join('')}
                </div>
                
                <div class="message-composer">
                    <div class="composer-header">
                        <input type="text" placeholder="To:" class="recipient-input">
                        <input type="text" placeholder="Subject:" class="subject-input">
                    </div>
                    <textarea placeholder="Type your message here..." class="message-textarea"></textarea>
                    <div class="composer-actions">
                        <button class="attach-btn">📎 Attach</button>
                        <button class="template-btn">📋 Template</button>
                        <button class="send-btn">Send Message</button>
                    </div>
                </div>
            </div>
        </div>
        `;
    }

    generateAdminHTML(title, domain, data) {
        const users = data.users || data.tenants || data.patients || [];
        
        return `
        <div class="admin-container">
            <div class="admin-header">
                <h3>${title}</h3>
                <div class="admin-actions">
                    <button class="add-user-btn">+ Add User</button>
                    <button class="export-btn">📊 Export Data</button>
                </div>
            </div>
            
            <div class="admin-content">
                <div class="user-table">
                    <table>
                        <thead>
                            <tr>
                                <th>Name</th>
                                <th>Role</th>
                                <th>Status</th>
                                <th>Last Activity</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${users.slice(0, 4).map(user => `
                                <tr>
                                    <td>${user.name}</td>
                                    <td>${user.role || 'User'}</td>
                                    <td><span class="status-badge ${user.status?.toLowerCase() || 'active'}">${user.status || 'Active'}</span></td>
                                    <td>${user.lastLogin || user.lastVisit || 'N/A'}</td>
                                    <td>
                                        <button class="action-btn edit">Edit</button>
                                        <button class="action-btn delete">Delete</button>
                                    </td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                </div>
                
                <div class="admin-sidebar">
                    <div class="settings-section">
                        <h4>System Settings</h4>
                        <div class="setting-item">
                            <label>Email Notifications</label>
                            <input type="checkbox" checked>
                        </div>
                        <div class="setting-item">
                            <label>Auto-backup</label>
                            <input type="checkbox" checked>
                        </div>
                        <div class="setting-item">
                            <label>Maintenance Mode</label>
                            <input type="checkbox">
                        </div>
                    </div>
                </div>
            </div>
        </div>
        `;
    }

    generateDataManagementHTML(title, domain, data) {
        const records = data.properties || data.patients || data.tasks || [
            { id: 1, name: "Sample Record 1", status: "Active", created: "2025-10-01" },
            { id: 2, name: "Sample Record 2", status: "Pending", created: "2025-09-28" },
            { id: 3, name: "Sample Record 3", status: "Completed", created: "2025-09-25" }
        ];

        return `
        <div class="data-management-container">
            <div data-header>
                <h3>${title}</h3>
                <div class="data-actions">
                    <input type="text" placeholder="Search records..." class="search-input">
                    <button class="filter-btn">Filter</button>
                    <button class="add-record-btn">+ Add Record</button>
                </div>
            </div>
            
            <div class="data-content">
                <div class="records-grid">
                    ${records.map(record => `
                        <div class="record-card">
                            <div class="record-header">
                                <h4>${record.name || record.address || `Record #${record.id}`}</h4>
                                <span class="status-badge ${record.status?.toLowerCase() || 'active'}">${record.status || 'Active'}</span>
                            </div>
                            <div class="record-details">
                                ${Object.entries(record).filter(([key]) => !['id', 'name', 'status'].includes(key)).map(([key, value]) => `
                                    <div class="detail-row">
                                        <span class="detail-label">${key}:</span>
                                        <span class="detail-value">${value}</span>
                                    </div>
                                `).join('')}
                            </div>
                            <div class="record-actions">
                                <button class="edit-btn">✏️ Edit</button>
                                <button class="view-btn">👁️ View</button>
                                <button class="delete-btn">🗑️ Delete</button>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        </div>
        `;
    }

    generateInterfaceHTML(title, domain, data) {
        return `
        <div class="interface-container">
            <div class="interface-header">
                <h3>${title}</h3>
                <div class="interface-nav">
                    <button class="nav-tab active">Overview</button>
                    <button class="nav-tab">Details</button>
                    <button class="nav-tab">Settings</button>
                </div>
            </div>
            
            <div class="interface-content">
                <div class="content-section">
                    <h4>Quick Actions</h4>
                    <div class="action-grid">
                        <button class="action-card">
                            <div class="action-icon">📊</div>
                            <div class="action-title">View Reports</div>
                            <div class="action-desc">Access detailed analytics</div>
                        </button>
                        <button class="action-card">
                            <div class="action-icon">👥</div>
                            <div class="action-title">Manage Users</div>
                            <div class="action-desc">Add or edit user accounts</div>
                        </button>
                        <button class="action-card">
                            <div class="action-icon">⚙️</div>
                            <div class="action-title">System Settings</div>
                            <div class="action-desc">Configure system preferences</div>
                        </button>
                        <button class="action-card">
                            <div class="action-icon">📞</div>
                            <div class="action-title">Get Support</div>
                            <div class="action-desc">Contact technical support</div>
                        </button>
                    </div>
                </div>
                
                <div class="form-section">
                    <h4>Create New Request</h4>
                    <form class="request-form">
                        <div class="form-row">
                            <label>Request Type</label>
                            <select>
                                <option>General Inquiry</option>
                                <option>Technical Support</option>
                                <option>Feature Request</option>
                                <option>Bug Report</option>
                            </select>
                        </div>
                        <div class="form-row">
                            <label>Priority</label>
                            <select>
                                <option>Low</option>
                                <option>Medium</option>
                                <option>High</option>
                                <option>Urgent</option>
                            </select>
                        </div>
                        <div class="form-row">
                            <label>Description</label>
                            <textarea placeholder="Describe your request in detail..."></textarea>
                        </div>
                        <button type="submit" class="submit-btn">Submit Request</button>
                    </form>
                </div>
            </div>
        </div>
        `;
    }
}