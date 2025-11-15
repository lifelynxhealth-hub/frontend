import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Brain, Send, User, Bot, Calendar, FileText, Home } from "lucide-react";
import { Link } from "react-router-dom";
import React from "react";


interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

const Chat = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      role: "assistant",
      content: "Hello! I'm your AI health assistant. I can help you understand your symptoms and provide health insights. How are you feeling today?",
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const commonSymptoms = [
    "Headache",
    "Fever",
    "Cough",
    "Fatigue",
    "Nausea",
    "Chest Pain",
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const sendMessage = async (text: string) => {
    if (!text.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: text,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInput("");
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: `I understand you're experiencing ${text.toLowerCase()}. Based on your symptoms and health records, here are my insights:\n\n🔍 Analysis:\n• This could be related to stress, dehydration, or insufficient rest\n• Severity appears to be mild to moderate\n• Duration should be monitored closely\n\n💡 Recommendations:\n• Stay hydrated and get adequate rest\n• Monitor symptoms over the next 24-48 hours\n• Avoid strenuous activities\n\n📋 I've generated a detailed AI report for you. Would you like to:\n1. View your full medical report\n2. Book an appointment with a nearby doctor\n3. Continue discussing your symptoms`,
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, aiResponse]);
      setIsTyping(false);
    }, 1500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-background via-muted/20 to-background flex flex-col">
      {/* Header */}
      <div className="border-b border-cyan-50 shadow-lg backdrop-blur-lg">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-primary flex items-center justify-center">
                <Brain className="w-5 h-5 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-xl font-bold">AI Health Assistant</h1>
                <p className="text-sm text-muted-foreground">Always here to help</p>
              </div>
            </div>
            <div className="flex gap-2">
              <Link to="/patient-dashboard">
                <Button variant="outline" size="sm">
                  <Home className="w-4 h-4 mr-2" />
                  Dashboard
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Chat Messages */}
      <div className="flex-1 overflow-y-auto">
        <div className="container mx-auto px-4 py-6 max-w-4xl border-cyan-50 shadow-lg">
          <div className="space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex gap-3 ${
                  message.role === "user" ? "justify-end" : "justify-start"
                } animate-fade-up`}
              >
                {message.role === "assistant" && (
                  <div className="w-8 h-8 rounded-full bg-gradient-secondary flex items-center justify-center shrink-0">
                    <Bot className="w-4 h-4 text-secondary-foreground" />
                  </div>
                )}
                <Card
                  className={`p-4 max-w-[80%] ${
                    message.role === "user"
                      ? "bg-gradient-primary text-primary-foreground"
                      : "bg-card border-cyan-50 shadow-lg"
                  }`}
                >
                  <p className="whitespace-pre-line">{message.content}</p>
                  <span
                    className={`text-xs mt-2 block ${
                      message.role === "user"
                        ? "text-primary-foreground/70"
                        : "text-muted-foreground"
                    }`}
                  >
                    {message.timestamp.toLocaleTimeString([], {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </span>
                </Card>
                {message.role === "user" && (
                  <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center shrink-0">
                    <User className="w-4 h-4" />
                  </div>
                )}
              </div>
            ))}
            {isTyping && (
              <div className="flex gap-3 animate-fade-up">
                <div className="w-8 h-8 rounded-full bg-gradient-secondary flex items-center justify-center">
                  <Bot className="w-4 h-4 text-secondary-foreground" />
                </div>
                <Card className="p-4 border-cyan-50 shadow-lg">
                  <div className="flex gap-1 border-cyan-50 shadow-lg">
                    <span className="w-2 h-2 rounded-full bg-muted-foreground animate-bounce"></span>
                    <span className="w-2 h-2 rounded-full bg-muted-foreground animate-bounce" style={{ animationDelay: "0.1s" }}></span>
                    <span className="w-2 h-2 rounded-full bg-muted-foreground animate-bounce" style={{ animationDelay: "0.2s" }}></span>
                  </div>
                </Card>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="border-t border-cyan-50 shadow-lg bg-background/80 backdrop-blur-lg">
        <div className="container mx-auto px-4 py-3">
          <div className="flex gap-2 overflow-x-auto pb-2">
            {commonSymptoms.map((symptom) => (
              <Button
                key={symptom}
                variant="outline"
                size="sm"
                onClick={() => sendMessage(symptom)}
                className="whitespace-nowrap"
              >
                {symptom}
              </Button>
            ))}
          </div>
        </div>
      </div>

      {/* Input Area */}
      <div className="border-t border-cyan-50 shadow-lg bg-background">
        <div className="container mx-auto px-4 py-4 max-w-4xl ">
          <form onSubmit={handleSubmit} className="flex gap-2">
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Describe your symptoms..."
              className="flex-1"
            />
            <Button type="submit" className="bg-gradient-primary hover:opacity-90">
              <Send className="w-4 h-4" />
            </Button>
          </form>
          <div className="flex gap-3 mt-3 ">
            <Link to="/medical-report" className="flex-1 ">
              <Button variant="outline" size="sm" className="w-full ">
                <FileText className="w-4 h-4 mr-2" />
                View AI Report
              </Button>
            </Link>
            <Link to="/book-appointment" className="flex-1">
              <Button size="sm" className="w-full bg-gradient-primary">
                <Calendar className="w-4 h-4 mr-2" />
                Book Doctor
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Chat;
