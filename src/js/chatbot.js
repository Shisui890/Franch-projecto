// Chatbot functionality with Groq API integration
class Chatbot {
    constructor() {
        this.toggleButton = document.getElementById('chatbot-toggle');
        this.closeButton = document.getElementById('chatbot-close');
        this.window = document.getElementById('chatbot-window');
        this.messagesContainer = document.getElementById('chatbot-messages');
        this.input = document.getElementById('chatbot-input');
        this.sendButton = document.getElementById('chatbot-send');

        this.groqUrl = 'https://api.groq.com/openai/v1/chat/completions';
        this.groqKey = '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';
        this.model = 'llama-3.1-8b-instant';
        this.conversationHistory = [];

        this.init();
    }

    init() {
        this.toggleButton.addEventListener('click', () => {
            this.window.classList.toggle('active');
        });

        this.closeButton.addEventListener('click', () => {
            this.window.classList.remove('active');
        });

        this.sendButton.addEventListener('click', () => {
            this.sendMessage();
        });

        this.input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.sendMessage();
            }
        });
    }

    async sendMessage() {
        const message = this.input.value.trim();
        if (!message) return;

        this.addMessage(message, 'user');
        this.input.value = '';

        this.input.disabled = true;
        this.sendButton.disabled = true;

        this.showTyping();

        try {
            const response = await this.callGroq(message);
            this.removeTyping();
            this.addMessage(response, 'bot');
        } catch (error) {
            this.removeTyping();
            this.addMessage(
                'Desculpe, ocorreu um erro ao processar sua mensagem. ' +
                'Verifique se a chave de API do Groq está configurada em src/js/chatbot.js.',
                'bot'
            );
            console.error('Error calling Groq:', error);
        }

        this.input.disabled = false;
        this.sendButton.disabled = false;
        this.input.focus();
    }

    async callGroq(message) {
        if (!this.groqKey) {
            throw new Error('Groq API key not configured');
        }

        const systemPrompt = `Você é um assistente especializado em informações sobre a França.
Responda apenas sobre tópicos relacionados à França, incluindo:
- História (Revolução Francesa, monarquia, guerras, etc.)
- Cultura (gastronomia, arte, literatura, música, etc.)
- Geografia (cidades, rios, montanhas, clima, etc.)
- Turismo (pontos turísticos, monumentos, museus, etc.)
- Costumes e tradições francesas

Se a pergunta não for sobre a França, educationamente explique que você só pode responder sobre temas franceses.
Responda em português brasileiro de forma clara e educada.`;

        const messages = [
            { role: 'system', content: systemPrompt },
            ...this.conversationHistory,
            { role: 'user', content: message }
        ];

        const payload = {
            model: this.model,
            messages: messages,
            temperature: 0.7,
            max_tokens: 500
        };

        let response;
        try {
            response = await fetch(this.groqUrl, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${this.groqKey}`
                },
                body: JSON.stringify(payload)
            });
        } catch (corsError) {
            const proxyUrl = 'https://corsproxy.io/?' + encodeURIComponent(this.groqUrl);
            response = await fetch(proxyUrl, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${this.groqKey}`
                },
                body: JSON.stringify(payload)
            });
        }

        if (!response.ok) {
            const err = await response.text();
            throw new Error(`Groq API error ${response.status}: ${err}`);
        }

        const data = await response.json();
        const botResponse = data.choices[0].message.content;

        this.conversationHistory.push({ role: 'user', content: message });
        this.conversationHistory.push({ role: 'assistant', content: botResponse });

        if (this.conversationHistory.length > 10) {
            this.conversationHistory = this.conversationHistory.slice(-10);
        }

        return botResponse;
    }

    addMessage(text, sender) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${sender}`;

        const paragraph = document.createElement('p');
        paragraph.textContent = text;

        messageDiv.appendChild(paragraph);
        this.messagesContainer.appendChild(messageDiv);

        this.messagesContainer.scrollTop = this.messagesContainer.scrollHeight;
    }

    showTyping() {
        const typingDiv = document.createElement('div');
        typingDiv.className = 'message bot typing';
        typingDiv.id = 'typing-indicator';
        typingDiv.innerHTML = '<p>Digitando...</p>';
        this.messagesContainer.appendChild(typingDiv);
        this.messagesContainer.scrollTop = this.messagesContainer.scrollHeight;
    }

    removeTyping() {
        const typingIndicator = document.getElementById('typing-indicator');
        if (typingIndicator) {
            typingIndicator.remove();
        }
    }
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        new Chatbot();
    });
} else {
    new Chatbot();
}

