// Chatbot.jsx
import React, { useState, useEffect, useRef } from 'react';

// NOTE: No external CSS import needed. We use Tailwind/Inline styles for isolation.

const Chatbot = () => {
    const [chatHistory, setChatHistory] = useState([]);
    const [messageInput, setMessageInput] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const [apiStatus, setApiStatus] = useState('online');
    const chatMessagesRef = useRef(null);

    // Groq API Configuration (Keep your API key here)
    // Groq API Configuration
    const GROQ_API_KEY = import.meta.env.VITE_GROQ_API_KEY;
    const GROQ_API_URL = "https://api.groq.com/openai/v1/chat/completions";

    // Initialize with welcome message
    useEffect(() => {
        const welcomeMessage = {
            role: 'assistant',
            content: `👋 Welcome! I'm your AI Pilgrimage Crowd Management Assistant.

I can help you with:
• 🏛️ Temple crowd prediction and analysis
• 🛡️ Safety protocol recommendations  
• 📊 Queue management optimization
• 🚦 Traffic and parking strategies
• 📢 Communication with devotees
• 🚨 Emergency response planning
• 📈 Data interpretation and insights

What would you like to know about managing pilgrimage crowds?`,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };

        setChatHistory([welcomeMessage]);
        testConnection();
    }, []);

    // Scroll to bottom when new messages are added
    useEffect(() => {
        if (chatMessagesRef.current) {
            chatMessagesRef.current.scrollTop = chatMessagesRef.current.scrollHeight;
        }
    }, [chatHistory]);

    // Format message content (This function is fine)
    const formatMessageContent = (content) => {
        return content
            .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
            .replace(/\*(.*?)\*/g, '<em>$1</em>')
            .replace(/\n/g, '<br>');
    };

    // Test API connection (Logic is fine)
    const testConnection = async () => {
        try {
            const response = await fetch("https://api.groq.com/openai/v1/models", {
                headers: {
                    'Authorization': `Bearer ${GROQ_API_KEY}`
                }
            });

            if (response.ok) {
                setApiStatus('online');
            } else {
                throw new Error('API not responding');
            }
        } catch (error) {
            setApiStatus('offline');
        }
    };

    // Get AI response from Groq API (Logic is fine)
    const getGroqAIResponse = async (userMessage) => {
        try {
            const messages = [
                {
                    role: "system",
                    content: `You are an expert AI assistant specialized in pilgrimage crowd management for Indian temples like Somnath, Dwarka, Ambaji, and Pavagadh in Gujarat. You provide detailed, practical advice on:

KEY AREAS OF EXPERTISE:
1. Crowd prediction and risk assessment
2. Safety protocols and emergency response
3. Queue management and optimization
4. Traffic control and parking strategies
5. Communication with devotees
6. Resource allocation and staff deployment
7. Weather impact analysis on pilgrim flow
8. Festival and seasonal planning

STRICT RULES:
1. ONLY answer questions related to: crowd management, safety protocols, queue systems, traffic control, emergency response, pilgrim communication, temple infrastructure
2. If asked about travel, tourism, personal advice, or unrelated topics, politely decline and redirect to pilgrimage crowd management
3. Focus ONLY on: Somnath, Dwarka, Ambaji, Pavagadh temples in Gujarat
4. Topics you CAN discuss: crowd prediction, risk assessment, queue optimization, safety measures, traffic management, resource allocation

RESPONSE STYLE:
- Professional yet approachable
- Structured with clear sections
- Include specific examples and numbers
- Provide step-by-step guidance when appropriate
- Emphasize safety and spiritual experience balance`
                },
                ...chatHistory.slice(-6).map(msg => ({
                    role: msg.role,
                    content: msg.content
                }))
            ];

            const response = await fetch(GROQ_API_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${GROQ_API_KEY}`
                },
                body: JSON.stringify({
                    messages: messages,
                    model: "llama-3.1-8b-instant",
                    temperature: 0.7,
                    max_tokens: 1024,
                    top_p: 1,
                    stream: false
                })
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.error?.message || `API error: ${response.status}`);
            }

            const data = await response.json();
            return data.choices[0].message.content;

        } catch (error) {
            console.error('Groq API Error:', error);
            throw new Error(`Failed to get AI response: ${error.message}`);
        }
    };

    // FIX: Combined API call logic used by both the form and quick buttons
    const handleApiCall = async (messageContent) => {
        setIsTyping(true);

        // Add user message to chat immediately
        const userMessageObj = {
            role: 'user',
            content: messageContent,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
        setChatHistory(prev => [...prev, userMessageObj]);

        try {
            const aiResponse = await getGroqAIResponse(messageContent);
            
            const aiMessageObj = {
                role: 'assistant',
                content: aiResponse,
                timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
            };
            setChatHistory(prev => [...prev, aiMessageObj]);
            
        } catch (error) {
            const errorMessage = {
                role: 'assistant',
                content: `❌ Error: ${error.message}. Please check your API key or try again.`,
                timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
            };
            setChatHistory(prev => [...prev, errorMessage]);
        } finally {
            setIsTyping(false);
        }
    };

    // Send message function (Used by main input and Ctrl+Enter)
    const sendMessage = async (e) => {
        e.preventDefault();
        
        const messageContent = messageInput.trim();
        if (!messageContent || isTyping) return; // Prevent double-send/sending when empty

        // 1. Clear input for main form submission
        setMessageInput('');
        
        // 2. Trigger the API call logic
        await handleApiCall(messageContent);
    };

    // FIX: Quick question handler - NOW handles its own flow
    const askQuestion = async (question) => {
        if (isTyping) return; // Prevent simultaneous calls

        // 1. Set the input field for visual feedback (like the index.html does)
        setMessageInput(question);
        
        // 2. Immediately call the API logic with the question text
        await handleApiCall(question);

        // 3. Clear the input only after the call completes (or let the user manually clear it)
        // Leaving it filled is better for quick buttons, so the user can easily edit and resend.
    };

    // Insert example question (Logic is fine)
    const insertExample = () => {
        const examples = [
            "What are the specific safety protocols for managing 50,000 devotees at Somnath Temple during Mahashivratri?",
            "How does our AI system predict crowd density changes throughout the day at Dwarka Temple?",
            "What emergency response measures should be activated when crowd density exceeds 4 people per square meter?",
            "How can we optimize traffic flow for the upcoming Janmashtami festival at Dwarka Temple?",
            "What communication strategies work best for informing devotees about sudden weather changes during pilgrimage?",
            "How do we calculate risk scores for different crowd density levels at Ambaji Temple?",
            "What are the best queue management practices for handling elderly and differently-abled devotees?",
            "How does weather forecasting integrate with our crowd prediction models for Pavagadh Temple?"
        ];

        const randomExample = examples[Math.floor(Math.random() * examples.length)];
        setMessageInput(randomExample);
    };

    // Clear chat history (Logic is fine)
    const clearChat = () => {
        setChatHistory([]);

        const welcomeMessage = {
            role: 'assistant',
            content: 'Chat history cleared. How can I assist you with pilgrimage crowd management today?',
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };

        setChatHistory([welcomeMessage]);
    };

    // Handle keyboard shortcut (Logic is fine)
    const handleKeyDown = (e) => {
        if (e.ctrlKey && e.key === 'Enter') {
            // Need to manually submit the form for React function to trigger with 'e'
            document.querySelector('.chatbot-form').dispatchEvent(new Event('submit', { cancelable: true, bubbles: true }));
            e.preventDefault(); // Prevent default newline from Ctrl+Enter
        }
    };

    // --- Tailwind Classes Used for Styling ---
    const assistantMessageStyle = "bg-purple-50 text-gray-800 self-start rounded-r-xl rounded-bl-xl p-3 max-w-[80%]";
    const userMessageStyle = "bg-purple-600 text-white self-end rounded-l-xl rounded-br-xl p-3 max-w-[80%]";

    return (
        // Main Container: Full viewport, light background
        <div className="min-h-screen bg-gray-100 p-4 sm:p-8 font-sans">
            
            {/* Header */}
            <div className="w-full max-w-7xl mx-auto text-center py-6 sm:py-8 mb-6 bg-white shadow-md rounded-xl">
                <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900">🕉️ AI Pilgrimage Crowd Assistant</h1>
                <p className="text-lg text-gray-600 mt-2">Your intelligent guide for temple crowd management and safety</p>
            </div>

            {/* Main Content Area: Flex layout for sidebar and chat */}
            <div className="w-full max-w-7xl mx-auto flex flex-col lg:flex-row gap-6">
                
                {/* Sidebar */}
                <div className="w-full lg:w-1/4 p-4 bg-white rounded-xl shadow-lg flex flex-col space-y-6">
                    
                    {/* API Status */}
                    <div className="border-b pb-4 border-gray-200">
                        <div className={`text-center py-2 px-3 rounded-lg font-semibold text-sm ${apiStatus === 'online' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                            {apiStatus === 'online' ? '✅ Connected to Groq AI' : '❌ API Connection Failed'}
                        </div>
                        <button 
                            className="mt-3 w-full bg-red-50 hover:bg-red-100 text-red-600 font-semibold py-2 rounded-lg transition duration-200" 
                            onClick={clearChat}
                        >
                            🗑️ Clear Chat History
                        </button>
                    </div>

                    {/* Quick Questions */}
                    <div className="space-y-3">
                        <h3 className="text-lg font-bold text-gray-900 border-b pb-2">💡 Quick Questions</h3>
                        <div className="flex flex-wrap gap-2">
                            {[
                                'What factors affect crowd density most?',
                                'How is crowd risk score calculated?',
                                'What protocols for high-risk situations?',
                                'Explain different crowd risk levels',
                                'How accurate is the AI prediction?',
                                'Emergency response recommendations',
                                'How does weather affect pilgrim flow?',
                                'Best queue management practices',
                                'Traffic management strategies',
                                'Communication protocols for devotees'
                            ].map((q) => (
                                <button
                                    key={q}
                                    className="text-sm px-3 py-1 bg-gray-100 text-gray-700 border border-gray-300 rounded-full hover:bg-purple-50 hover:border-purple-300 transition duration-200"
                                    onClick={() => askQuestion(q)}
                                    disabled={isTyping} // Disable when busy
                                >
                                    {q}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* About Assistant */}
                    <div className="pt-4 border-t border-gray-200">
                        <h3 className="text-lg font-bold text-gray-900 mb-2">ℹ️ About Assistant</h3>
                        <p className="text-sm text-gray-600 leading-relaxed">
                            Specialized in pilgrimage crowd management:
                            • Risk assessment & prediction
                            • Safety protocol guidance  
                            • Queue optimization
                            • Emergency response planning
                            • Data analysis & insights
                        </p>
                    </div>
                </div>

                {/* Chat Area */}
                <div className="w-full lg:w-3/4 bg-white rounded-xl shadow-lg flex flex-col h-[70vh]">
                    
                    {/* Chat Header */}
                    <div className="p-4 border-b border-gray-200">
                        <h3 className="text-xl font-semibold text-gray-900">💬 Chat with Crowd Management AI</h3>
                    </div>

                    {/* Chat Messages */}
                    <div className="flex-1 overflow-y-auto p-4 space-y-4" ref={chatMessagesRef}>
                        {chatHistory.map((message, index) => (
                            <div 
                                key={index} 
                                className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
                            >
                                <div className={message.role === 'user' ? userMessageStyle : assistantMessageStyle}>
                                    <div dangerouslySetInnerHTML={{ __html: formatMessageContent(message.content) }} />
                                    <div className="text-xs mt-1 opacity-70" style={{ color: message.role === 'user' ? 'rgba(255, 255, 255, 0.8)' : '#6b7280' }}>
                                        {message.timestamp}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Typing Indicator */}
                    {isTyping && (
                        <div className="p-4 text-gray-500 italic text-sm border-t border-gray-200">
                            🤔 AI is thinking...
                        </div>
                    )}

                    {/* Chat Input Area */}
                    <div className="p-4 border-t border-gray-200">
                        <form className="flex space-x-3 chatbot-form" onSubmit={sendMessage}>
                            <textarea
                                className="flex-1 p-3 border border-gray-300 rounded-lg focus:ring-purple-500 focus:border-purple-500 resize-none"
                                value={messageInput}
                                onChange={(e) => setMessageInput(e.target.value)}
                                onKeyDown={handleKeyDown}
                                placeholder="Ask about crowd management, safety protocols, or data analysis..."
                                rows="3"
                                disabled={isTyping} // Disable when busy
                            />

                            <button 
                                type="submit" 
                                className="px-6 py-2 bg-purple-600 text-white font-semibold rounded-lg shadow-md hover:bg-purple-700 transition duration-200 self-center"
                                disabled={isTyping}
                            >
                                🚀 Send
                            </button>

                            <button 
                                type="button" 
                                className="px-6 py-2 bg-gray-200 text-gray-800 font-semibold rounded-lg shadow-md hover:bg-gray-300 transition duration-200 self-center" 
                                onClick={insertExample}
                                disabled={isTyping}
                            >
                                📝 Example
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Chatbot;