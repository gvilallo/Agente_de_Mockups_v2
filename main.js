// Main application logic for the Digital Architect agent

class DigitalArchitect {
    constructor() {
        this.domainKnowledge = new DomainKnowledge();
        this.mockupGenerator = new MockupGenerator();
        this.currentDomain = null;
        this.currentQuestionIndex = 0;
        this.responses = [];
        this.knowledgeExtraction = new Set();
        this.questions = [];
        this.isProcessing = false;
        
        this.initializeEventListeners();
    }

    initializeEventListeners() {
        // Domain selection
        document.querySelectorAll('.domain-card').forEach(card => {
            card.addEventListener('click', (e) => this.selectDomain(e));
        });

        // Chat input
        const chatInput = document.getElementById('chat-input');
        const sendButton = document.getElementById('send-button');
        
        sendButton.addEventListener('click', () => this.sendMessage());
        chatInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.sendMessage();
            }
        });
    }

    selectDomain(event) {
        // Remove previous selection
        document.querySelectorAll('.domain-card').forEach(card => {
            card.classList.remove('selected');
        });

        // Select new domain
        const card = event.currentTarget;
        card.classList.add('selected');
        this.currentDomain = card.dataset.domain;

        // Show chat interface
        const chatInterface = document.getElementById('chat-interface');
        chatInterface.classList.add('active');

        // Enable chat input
        const chatInput = document.getElementById('chat-input');
        const sendButton = document.getElementById('send-button');
        chatInput.disabled = false;
        sendButton.disabled = false;

        // Load questions for the domain
        this.questions = this.domainKnowledge.getDomainQuestions(this.currentDomain);
        document.getElementById('total-questions').textContent = this.questions.length;

        // Start conversation
        setTimeout(() => {
            this.askNextQuestion();
        }, 1000);
    }

    askNextQuestion() {
        if (this.currentQuestionIndex >= this.questions.length) {
            this.completeConversation();
            return;
        }

        const question = this.questions[this.currentQuestionIndex];
        this.addAgentMessage(question);
        this.currentQuestionIndex++;
        
        // Update progress
        document.getElementById('question-counter').textContent = this.currentQuestionIndex;
    }

    addAgentMessage(message) {
        const chatMessages = document.getElementById('chat-messages');
        const messageElement = document.createElement('div');
        messageElement.className = 'message agent';
        messageElement.innerHTML = `
            <div class="message-avatar">🤖</div>
            <div class="message-content">
                <div class="message-text">${message}</div>
            </div>
        `;
        
        chatMessages.appendChild(messageElement);
        chatMessages.scrollTop = chatMessages.scrollHeight;

        // Show typing indicator briefly
        this.showTypingIndicator();
    }

    showTypingIndicator() {
        const typingIndicator = document.getElementById('typing-indicator');
        typingIndicator.classList.add('active');
        
        setTimeout(() => {
            typingIndicator.classList.remove('active');
        }, 1500);
    }

    sendMessage() {
        const chatInput = document.getElementById('chat-input');
        const message = chatInput.value.trim();
        
        if (!message || this.isProcessing) return;

        // Add user message to chat
        this.addUserMessage(message);
        
        // Store response
        this.responses.push({
            question: this.questions[this.currentQuestionIndex - 1],
            answer: message,
            timestamp: new Date().toISOString()
        });

        // Extract knowledge from response
        this.extractKnowledge(message);

        // Clear input
        chatInput.value = '';

        // Process response and ask next question
        this.isProcessing = true;
        setTimeout(() => {
            this.analyzeResponseAndContinue(message);
        }, 1000);
    }

    addUserMessage(message) {
        const chatMessages = document.getElementById('chat-messages');
        const messageElement = document.createElement('div');
        messageElement.className = 'message user';
        messageElement.innerHTML = `
            <div class="message-avatar">👤</div>
            <div class="message-content">
                <div class="message-text">${message}</div>
            </div>
        `;
        
        chatMessages.appendChild(messageElement);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    extractKnowledge(response) {
        // Extract key entities and concepts from user response
        const keywords = this.extractKeywords(response);
        const domain = this.domainKnowledge.detectDomainFromResponse(response);
        
        keywords.forEach(keyword => {
            this.knowledgeExtraction.add(keyword);
        });

        this.updateKnowledgeDisplay();
    }

    extractKeywords(text) {
        // Simple keyword extraction - in a real implementation, this would use NLP
        const words = text.toLowerCase()
            .replace(/[^\w\s]/g, '')
            .split(' ')
            .filter(word => word.length > 3)
            .filter(word => !['this', 'that', 'with', 'have', 'will', 'need', 'want', 'like'].includes(word));
        
        return [...new Set(words)].slice(0, 5); // Limit to 5 keywords per response
    }

    updateKnowledgeDisplay() {
        const knowledgeExtraction = document.getElementById('knowledge-extraction');
        const knowledgeItems = document.getElementById('knowledge-items');
        
        knowledgeExtraction.style.display = 'block';
        knowledgeItems.innerHTML = '';
        
        this.knowledgeExtraction.forEach(keyword => {
            const tag = document.createElement('span');
            tag.className = 'knowledge-tag';
            tag.textContent = keyword;
            knowledgeItems.appendChild(tag);
        });
    }

    analyzeResponseAndContinue(response) {
        // Analyze if we have enough information to generate mockups
        const hasEnoughInfo = this.checkSufficientInformation();
        
        if (hasEnoughInfo && this.currentQuestionIndex >= 5) {
            // Ask if user wants to proceed with mockup generation
            this.askToGenerateMockups();
        } else {
            // Continue with next question
            this.askNextQuestion();
        }
        
        this.isProcessing = false;
    }

    checkSufficientInformation() {
        // Check if we have enough information based on:
        // 1. Number of responses
        // 2. Diversity of knowledge extracted
        // 3. Key business requirements identified
        
        const minResponses = Math.min(8, this.questions.length);
        const minKnowledgeItems = 10;
        
        return this.responses.length >= minResponses && this.knowledgeExtraction.size >= minKnowledgeItems;
    }

    askToGenerateMockups() {
        const message = `Basándome en nuestra conversación, creo que tengo suficiente información para generar mockups significativos para tu solución de ${this.currentDomain.replace('_', ' ')}. 
        
¿Te gustaría que proceda con la generación de mockups interactivos, o prefieres responder algunas preguntas más para proporcionar especificaciones aún más detalladas?`;
        
        this.addAgentMessage(message);
        
        // Add special buttons for this decision
        this.showMockupDecisionButtons();
    }

    showMockupDecisionButtons() {
        const chatMessages = document.getElementById('chat-messages');
        const decisionElement = document.createElement('div');
        decisionElement.className = 'message agent';
        decisionElement.innerHTML = `
            <div class="message-avatar">🤖</div>
            <div class="message-content">
                <div class="mockup-decision-buttons">
                    <button onclick="app.generateMockupsNow()" class="mockup-button">Generar Mockups Ahora</button>
                    <button onclick="app.continueQuestions()" class="mockup-button secondary">Continuar con Más Preguntas</button>
                </div>
            </div>
        `;
        
        chatMessages.appendChild(decisionElement);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    generateMockupsNow() {
        // Hide chat interface
        document.getElementById('chat-interface').style.display = 'none';
        
        // Show mockup generation progress
        const mockupGeneration = document.getElementById('mockup-generation');
        mockupGeneration.classList.add('active');
        
        // Start mockup generation process
        this.startMockupGeneration();
    }

    continueQuestions() {
        // Continue with remaining questions
        this.askNextQuestion();
    }

    startMockupGeneration() {
        const progressFill = document.getElementById('progress-fill');
        const generationStatus = document.getElementById('generation-status');
        
        const pasos = [
            { progress: 20, status: 'Analizando tus requisitos...' },
            { progress: 40, status: 'Identificando características y flujos de usuario clave...' },
            { progress: 60, status: 'Diseñando componentes de interfaz de usuario...' },
            { progress: 80, status: 'Generando mockups interactivos...' },
            { progress: 100, status: '¡Mockups generados exitosamente!' }
        ];
        
        let currentStep = 0;
        
        const updateProgress = () => {
            if (currentStep < pasos.length) {
                const step = pasos[currentStep];
                progressFill.style.width = step.progress + '%';
                generationStatus.textContent = step.status;
                
                currentStep++;
                setTimeout(updateProgress, 1500);
            } else {
                // Show mockup actions
                setTimeout(() => {
                    document.getElementById('mockup-actions').style.display = 'block';
                }, 500);
            }
        };
        
        updateProgress();
        
        // Actually generate the mockups
        this.generateActualMockups();
    }

    generateActualMockups() {
        // Generate mockups based on collected information
        const mockups = this.mockupGenerator.generateMockups(
            this.currentDomain,
            {
                responses: this.responses,
                knowledge: Array.from(this.knowledgeExtraction),
                requirements: this.compileRequirements()
            },
            4 // Generate 4 mockups
        );
        
        // Store mockups for the mockups page
        localStorage.setItem('generatedMockups', JSON.stringify(mockups));
        localStorage.setItem('conversationData', JSON.stringify({
            domain: this.currentDomain,
            responses: this.responses,
            knowledge: Array.from(this.knowledgeExtraction),
            requirements: this.compileRequirements()
        }));
    }

    compileRequirements() {
        // Compile all collected information into structured requirements
        const requirements = {
            domain: this.currentDomain,
            keyFeatures: [],
            userRoles: [],
            integrations: [],
            priorities: [],
            constraints: []
        };
        
        // Analyze responses to extract structured requirements
        this.responses.forEach(response => {
            const answer = response.answer.toLowerCase();
            
            // Extract features
            if (answer.includes('need') || answer.includes('want') || answer.includes('require')) {
                requirements.keyFeatures.push(response.answer);
            }
            
            // Extract user roles
            if (answer.includes('user') || answer.includes('admin') || answer.includes('manager')) {
                requirements.userRoles.push(response.answer);
            }
            
            // Extract integrations
            if (answer.includes('integrate') || answer.includes('connect') || answer.includes('sync')) {
                requirements.integrations.push(response.answer);
            }
        });
        
        return requirements;
    }

    completeConversation() {
        // If we've reached the end of questions, generate mockups
        this.addAgentMessage(`¡Gracias por proporcionar toda la información! Ahora tengo una comprensión completa de tus requisitos. Permíteme generar mockups interactivos basados en nuestra conversación.`);
        
        setTimeout(() => {
            this.generateMockupsNow();
        }, 2000);
    }
}

// Initialize the application
let app;
document.addEventListener('DOMContentLoaded', () => {
    app = new DigitalArchitect();
});

// Global functions for HTML onclick handlers
function generateMockupsNow() {
    app.generateMockupsNow();
}

function continueQuestions() {
    app.continueQuestions();
}