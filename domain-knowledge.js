// Domain-specific knowledge and question banks for the conversational agent

class DomainKnowledge {
    constructor() {
        this.domains = {
            real_estate: {
                name: "Real Estate & Property Management",
                icon: "🏢",
                questions: [
                    "¿Qué tipo de propiedades gestionas? (residenciales, comerciales, mixtas)",
                    "¿Cuántas propiedades tienes actualmente en tu portafolio?",
                    "¿Cuáles son los principales desafíos en tu proceso actual de gestión de propiedades?",
                    "¿Actualmente utilizas algún software de gestión de propiedades?",
                    "¿Qué canales de comunicación utilizas con los inquilinos?",
                    "¿Cómo manejas las solicitudes de mantenimiento y órdenes de trabajo?",
                    "¿Cuál es tu proceso para la recolección de renta y seguimiento de pagos?",
                    "¿Necesitas capacidades de evaluación y verificación de antecedentes de inquilinos?",
                    "¿Cómo gestionas los contratos de arrendamiento y renovaciones?",
                    "¿Qué reportes y análisis necesitas para el rendimiento de las propiedades?",
                    "¿Tienes múltiples administradores de propiedades o personal usando el sistema?",
                    "¿Cuál es tu proceso para manejar quejas y problemas de los inquilinos?",
                    "¿Necesitas integración con software de contabilidad?",
                    "¿Cómo comercializas actualmente las propiedades disponibles?",
                    "¿Qué características de comunicación con inquilinos son más importantes para ti?",
                    "¿Necesitas gestión de documentos para contratos y acuerdos?",
                    "¿Cuál es tu proceso para inspecciones de propiedades y reportes de condición?",
                    "¿Gestionas rentas a corto plazo o arrendamientos a largo plazo?",
                    "¿Qué sistemas de notificación necesitas (email, SMS, WhatsApp)?",
                    "¿Cómo manejas los pagos atrasados y cobranzas?"
                ],
                mockupTypes: [
                    "Panel de Control y Centro de Comunicación para Inquilinos",
                    "Panel de Administración para Gestores de Propiedades", 
                    "Dashboard de Reportes para Propietarios/Inversores",
                    "Sistema de Solicitudes de Mantenimiento",
                    "Interfaz de Pagos y Facturación"
                ]
            },
            healthcare: {
                name: "Healthcare & Medical Practice",
                icon: "🏥", 
                questions: [
                    "¿Qué tipo de práctica médica operas?",
                    "¿Cuántos proveedores de salud trabajan en tu práctica?",
                    "¿Cuál es tu sistema actual de gestión de pacientes?",
                    "¿Necesitas capacidades de programación de citas?",
                    "¿Qué métodos de comunicación con pacientes utilizas actualmente?",
                    "¿Cómo manejas los registros de pacientes y historial médico?",
                    "¿Necesitas características de telemedicina o consultas virtuales?",
                    "¿Cuál es tu proceso para la gestión de prescripciones?",
                    "¿Cómo manejas la facturación y reclamaciones de seguros?",
                    "¿Necesitas características de gestión y programación de personal?",
                    "¿Qué reportes y análisis necesitas para la gestión de la práctica?",
                    "¿Cómo gestionas la admisión y registro de pacientes?",
                    "¿Necesitas integración con sistemas de laboratorio o equipos de diagnóstico?",
                    "¿Cuál es tu proceso para el seguimiento de atención y recordatorios?",
                    "¿Cómo manejas el consentimiento del paciente y el cumplimiento de privacidad?",
                    "¿Necesitas gestión de práctica multiubicación?",
                    "¿Qué protocolos de atención de emergencia o urgencia tienes?",
                    "¿Cómo gestionas el inventario de suministros médicos?",
                    "¿Qué recursos de educación al paciente proporcionas?",
                    "¿Necesitas gestión de referencias a especialistas?"
                ],
                mockupTypes: [
                    "Portal del Paciente y Centro de Comunicación",
                    "Dashboard del Proveedor de Salud",
                    "Sistema de Programación de Citas", 
                    "Interfaz de Registros Médicos",
                    "Gestión de Facturación y Seguros"
                ]
            },
            custom: {
                name: "Custom Business Solution",
                icon: "⚙️",
                questions: [
                    "¿En qué industria o sector empresarial estás?",
                    "¿Qué procesos de negocio específicos quieres mejorar?",
                    "¿Quiénes son los usuarios principales de tu sistema? (clientes, empleados, socios)",
                    "¿Cuáles son los principales puntos débiles en tu flujo de trabajo actual?",
                    "¿Tienes sistemas existentes que necesiten integración?",
                    "¿Qué tipo de datos necesitas gestionar y rastrear?",
                    "¿Cuántos usuarios necesitarán acceso al sistema?",
                    "¿Desde qué dispositivos accederán los usuarios al sistema?",
                    "¿Necesitas notificaciones o alertas en tiempo real?",
                    "¿Qué capacidades de reportes y análisis necesitas?",
                    "¿Cómo manejas actualmente la comunicación con clientes o usuarios?",
                    "¿Cuál es tu proceso para gestionar tareas o proyectos?",
                    "¿Necesitas características de gestión de inventario o activos?",
                    "¿Cómo manejas la facturación, pagos o transacciones financieras?",
                    "¿Qué seguridad y control de acceso necesitas?",
                    "¿Necesitas accesibilidad móvil para trabajadores de campo o usuarios remotos?",
                    "¿Cuál es tu método actual para la gestión de documentos?",
                    "¿Cómo rastreas el rendimiento o KPIs en tu negocio?",
                    "¿Necesitas flujos de trabajo automatizados o automatización de procesos?",
                    "¿Qué requisitos de cumplimiento o regulaciones tienes?"
                ],
                mockupTypes: [
                    "Dashboard y Análisis de Usuario",
                    "Interfaz de Gestión de Tareas",
                    "Centro de Comunicación",
                    "Sistema de Gestión de Datos",
                    "Panel de Control Administrativo"
                ]
            }
        };
    }

    getDomainQuestions(domain) {
        return this.domains[domain]?.questions || this.domains.custom.questions;
    }

    getDomainMockupTypes(domain) {
        return this.domains[domain]?.mockupTypes || this.domains.custom.mockupTypes;
    }

    getAllDomains() {
        return Object.keys(this.domains).map(key => ({
            key,
            name: this.domains[key].name,
            icon: this.domains[key].icon
        }));
    }

    detectDomainFromResponse(response) {
        const lowerResponse = response.toLowerCase();
        
        // Real estate keywords
        if (lowerResponse.includes('property') || lowerResponse.includes('tenant') || 
            lowerResponse.includes('rental') || lowerResponse.includes('lease') ||
            lowerResponse.includes('real estate') || lowerResponse.includes('landlord')) {
            return 'real_estate';
        }
        
        // Healthcare keywords
        if (lowerResponse.includes('patient') || lowerResponse.includes('medical') ||
            lowerResponse.includes('healthcare') || lowerResponse.includes('clinic') ||
            lowerResponse.includes('doctor') || lowerResponse.includes('appointment')) {
            return 'healthcare';
        }
        
        return 'custom';
    }
}

// Mockup data generators for different domains
class MockupDataGenerator {
    static generateRealEstateData() {
        return {
            tenants: [
                { id: 1, name: "John Smith", property: "Sunset Apartments #2B", rent: "$2,500", status: "Current", lastPayment: "2025-10-01" },
                { id: 2, name: "Sarah Johnson", property: "Oak Street House", rent: "$3,200", status: "Current", lastPayment: "2025-09-28" },
                { id: 3, name: "Mike Chen", property: "Downtown Loft #5A", rent: "$1,800", status: "Late", lastPayment: "2025-09-15" },
                { id: 4, name: "Lisa Rodriguez", property: "Garden Complex #12", rent: "$2,100", status: "Current", lastPayment: "2025-10-02" }
            ],
            properties: [
                { id: 1, address: "123 Main St, Apt 2B", type: "Apartment", units: 1, occupancy: "100%", monthlyIncome: "$2,500" },
                { id: 2, address: "456 Oak Street", type: "Single Family", units: 1, occupancy: "100%", monthlyIncome: "$3,200" },
                { id: 3, address: "789 Downtown Ave", type: "Loft", units: 1, occupancy: "100%", monthlyIncome: "$1,800" },
                { id: 4, address: "321 Garden Road", type: "Condo", units: 1, occupancy: "100%", monthlyIncome: "$2,100" }
            ],
            maintenanceRequests: [
                { id: 1, tenant: "John Smith", issue: "Leaky faucet", priority: "Medium", status: "In Progress", assignedTo: "Mike's Plumbing" },
                { id: 2, tenant: "Sarah Johnson", issue: "AC not cooling", priority: "High", status: "Pending", assignedTo: "Cool Air HVAC" },
                { id: 3, tenant: "Lisa Rodriguez", issue: "Light fixture replacement", priority: "Low", status: "Completed", assignedTo: "Internal Maintenance" }
            ]
        };
    }

    static generateHealthcareData() {
        return {
            patients: [
                { id: 1, name: "Robert Wilson", age: 45, lastVisit: "2025-09-15", nextAppointment: "2025-10-20", condition: "Diabetes Type 2" },
                { id: 2, name: "Emily Davis", age: 32, lastVisit: "2025-10-01", nextAppointment: "2025-11-15", condition: "Annual Checkup" },
                { id: 3, name: "James Brown", age: 67, lastVisit: "2025-09-28", nextAppointment: "2025-10-18", condition: "Hypertension" },
                { id: 4, name: "Maria Garcia", age: 28, lastVisit: "2025-09-20", nextAppointment: "2025-10-25", condition: "Prenatal Care" }
            ],
            appointments: [
                { id: 1, patient: "Robert Wilson", time: "09:00 AM", date: "2025-10-20", type: "Follow-up", provider: "Dr. Smith" },
                { id: 2, patient: "Maria Garcia", time: "10:30 AM", date: "2025-10-25", type: "Consultation", provider: "Dr. Johnson" },
                { id: 3, patient: "James Brown", time: "02:00 PM", date: "2025-10-18", type: "Check-up", provider: "Dr. Williams" }
            ],
            providers: [
                { id: 1, name: "Dr. Sarah Smith", specialty: "Internal Medicine", patients: 45, availability: "Available" },
                { id: 2, name: "Dr. Michael Johnson", specialty: "Family Medicine", patients: 52, availability: "Busy" },
                { id: 3, name: "Dr. Lisa Williams", specialty: "Cardiology", patients: 38, availability: "Available" }
            ]
        };
    }

    static generateCustomData() {
        return {
            users: [
                { id: 1, name: "Alex Thompson", role: "Admin", department: "Operations", lastLogin: "2025-10-15", status: "Active" },
                { id: 2, name: "Jennifer Lee", role: "Manager", department: "Sales", lastLogin: "2025-10-14", status: "Active" },
                { id: 3, name: "David Kim", role: "User", department: "Marketing", lastLogin: "2025-10-13", status: "Inactive" },
                { id: 4, name: "Rachel Green", role: "User", department: "Finance", lastLogin: "2025-10-15", status: "Active" }
            ],
            tasks: [
                { id: 1, title: "Quarterly Report", assignee: "Jennifer Lee", priority: "High", status: "In Progress", dueDate: "2025-10-25" },
                { id: 2, title: "System Update", assignee: "Alex Thompson", priority: "Medium", status: "Pending", dueDate: "2025-10-30" },
                { id: 3, title: "Client Presentation", assignee: "David Kim", priority: "High", status: "Completed", dueDate: "2025-10-10" },
                { id: 4, title: "Budget Review", assignee: "Rachel Green", priority: "Low", status: "In Progress", dueDate: "2025-11-05" }
            ],
            analytics: [
                { metric: "Active Users", value: "1,247", change: "+12%", trend: "up" },
                { metric: "Tasks Completed", value: "89", change: "+5%", trend: "up" },
                { metric: "Revenue", value: "$45,230", change: "-2%", trend: "down" },
                { metric: "Customer Satisfaction", value: "4.7/5", change: "+0.3", trend: "up" }
            ]
        };
    }

    static getMockupData(domain) {
        switch(domain) {
            case 'real_estate': return this.generateRealEstateData();
            case 'healthcare': return this.generateHealthcareData();
            default: return this.generateCustomData();
        }
    }
}