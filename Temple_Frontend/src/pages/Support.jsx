import React, { useState } from 'react';
// IMPORT Link from react-router-dom
import { Link } from 'react-router-dom';
// --- Icon Component ---
// A helper component to render SVG icons.
const Icon = ({ name, className }) => {
    const icons = {
        search: (
            <path d="m21 21-4.3-4.3" />
        ),
        chevronDown: (
            <path d="m6 9 6 6 6-6" />
        ),
        mail: (
            <>
                <rect width="20" height="16" x="2" y="4" rx="2" />
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
            </>
        ),
        messageCircle: (
            <path d="m3 21 1.9-5.7a8.5 8.5 0 1 1 3.8 3.8z" />
        ),
        phone: (
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
        ),
    };
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={className}
        >
            {icons[name]}
        </svg>
    );
};


// --- FAQ Item Component ---
// An accordion-style component for displaying a single FAQ item.
const FaqItem = ({ question, answer }) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="border-b border-gray-200 py-6">
            <dt>
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    className="flex w-full items-start justify-between text-left text-gray-900"
                >
                    <span className="text-base font-semibold">{question}</span>
                    <span className="ml-6 flex h-7 items-center">
                        <Icon name="chevronDown" className={`h-6 w-6 transform transition-transform duration-200 ${isOpen ? '-rotate-180' : 'rotate-0'}`} />
                    </span>
                </button>
            </dt>
            {isOpen && (
                <dd className="mt-2 pr-12">
                    <p className="text-base text-gray-600">{answer}</p>
                </dd>
            )}
        </div>
    );
};


// --- Main Help and Support Page Component ---
export default function Support() {
    const faqs = [
        {
            question: "How do I reset my password?",
            answer: "To reset your password, go to the login page and click on the 'Forgot Password' link. Follow the on-screen instructions to set up a new password for your account."
        },
        {
            question: "What are the system requirements?",
            answer: "Our platform is web-based and works on all modern browsers, including Google Chrome, Firefox, Safari, and Microsoft Edge. For the best experience, we recommend using the latest version of your browser."
        },
        {
            question: "How can I update my billing information?",
            answer: "You can update your billing information by navigating to the 'Account Settings' page, then clicking on the 'Billing' tab. From there, you can add or modify your payment details."
        },
        {
            question: "Is there a free trial available?",
            answer: "Yes, we offer a 14-day free trial for all new users. The trial gives you full access to all our features without requiring any payment information upfront."
        },
    ];

    return (
        <div className="bg-gray-50 min-h-screen font-sans">
            {/* --- Header Section --- */}
            <header className="bg-white shadow-sm">
                <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8 text-center">
                    <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl">
                        Help & Support
                    </h1>
                    <p className="mt-4 text-xl text-gray-600">
                        We're here to help. Find answers to your questions below.
                    </p>
                </div>
            </header>

            <main className="max-w-7xl mx-auto py-12 sm:px-6 lg:px-8">
                {/* --- Search Bar --- */}
                <div className="max-w-3xl mx-auto mb-16 px-4">
                    <div className="relative">
                        <input
                            type="search"
                            placeholder="Search for answers..."
                            className="w-full px-5 py-4 text-lg border border-gray-300 rounded-full shadow-sm focus:ring-purple-500 focus:border-purple-500"
                        />
                        <div className="absolute inset-y-0 right-0 flex py-1.5 pr-1.5">
                           <kbd className="inline-flex items-center px-4 font-sans text-lg text-gray-500 bg-gray-100 border border-gray-200 rounded-full">
                                <Icon name="search" className="h-6 w-6" />
                            </kbd>
                        </div>
                    </div>
                </div>

                {/* --- FAQ Section --- */}
                <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12 mb-16">
                     <h2 className="text-3xl font-bold text-gray-900 mb-8">Frequently Asked Questions</h2>
                    <dl className="space-y-4">
                        {faqs.map((faq, index) => (
                            <FaqItem key={index} question={faq.question} answer={faq.answer} />
                        ))}
                    </dl>
                </div>

                {/* --- Contact Us Section --- */}
                <div className="text-center">
                     <h2 className="text-3xl font-bold text-gray-900 mb-4">Still Need Help?</h2>
                     <p className="text-lg text-gray-600 mb-8">
                        Our support team is always ready to assist you.
                     </p>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                        
                        {/* Email Support Card */}
                        <div className="bg-white rounded-2xl shadow-lg p-8 flex flex-col items-center text-center">
                            <div className="bg-purple-100 p-4 rounded-full mb-4">
                                <Icon name="mail" className="h-8 w-8 text-purple-600" />
                            </div>
                            <h3 className="text-xl font-semibold text-gray-900 mb-2">Email Support</h3>
                            <p className="text-gray-600 mb-4">Get a detailed response within 24 hours.</p>
                            <a href="mailto:support@example.com" className="font-semibold text-purple-600 hover:text-purple-700">
                                support@example.com
                            </a>
                        </div>
                        
                        {/* Live Chat Card */}
                        <div className="bg-white rounded-2xl shadow-lg p-8 flex flex-col items-center text-center">
                            <div className="bg-purple-100 p-4 rounded-full mb-4">
                                <Icon name="messageCircle" className="h-8 w-8 text-purple-600" />
                            </div>
                            <h3 className="text-xl font-semibold text-gray-900 mb-2">Chat with Chatbot</h3>
                            <p className="text-gray-600 mb-4">Available Mon-Fri, 9 AM - 5 PM IST.</p>
                            {/* <a href="./Chatbot.jsx"> */}
                            <Link to="/chatbot" className="inline-block">
                                <button className="px-6 py-2 bg-purple-600 text-white font-semibold rounded-lg shadow-md hover:bg-purple-700" href = "./Chatbot.jsx">
                                    Start a Chat
                                </button>
                            </Link>
                            {/* </a> */}
                        </div>

                        {/* Phone Support Card */}
                        <div className="bg-white rounded-2xl shadow-lg p-8 flex flex-col items-center text-center">
                            <div className="bg-purple-100 p-4 rounded-full mb-4">
                                <Icon name="phone" className="h-8 w-8 text-purple-600" />
                            </div>
                            <h3 className="text-xl font-semibold text-gray-900 mb-2">Phone Support</h3>
                            <p className="text-gray-600 mb-4">Speak directly with our support agents.</p>
                            <a href="tel:+911234567890" className="font-semibold text-purple-600 hover:text-purple-700">
                                +91 123-456-7890
                            </a>
                        </div>

                    </div>
                </div>
            </main>
        </div>
    );
}
