'use client';

import React, { useState } from 'react';
import { queryKnowledgeBase, RetrievalResult } from '../../lib/rag/vectorRetriever';
import { OFFICIAL_KNOWLEDGE_BASE } from '../../lib/rag/ragKnowledgeBase';
import {
  BookOpen,
  Search,
  ShieldCheck,
  ExternalLink,
  Sparkles,
  AlertCircle,
  FileText,
  Send,
  User,
  Bot,
  Terminal,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';

interface ChatMessage {
  id: string;
  sender: 'user' | 'agent';
  text: string;
  timestamp: string;
  reasoningSteps?: string[];
  sources?: {
    institution: string;
    title: string;
    score: number;
    url?: string;
  }[];
}

export const RagAssistantView: React.FC = () => {
  const [activeSubTab, setActiveSubTab] = useState<'chat' | 'library'>('chat');
  const [query, setQuery] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [expandedThoughtId, setExpandedThoughtId] = useState<string | null>(null);

  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    {
      id: 'msg_default_1',
      sender: 'user',
      text: 'How long does a bank have to settle an account with a registered nominee under RBI rules, and do we need a court probate or succession certificate?',
      timestamp: '14:30',
    },
    {
      id: 'msg_default_2',
      sender: 'agent',
      text: `Under the Reserve Bank of India (RBI) Master Circular on Deceased Depositors:

1. **Turnaround Time:** The bank is legally required to settle the balance in the account to the registered nominee within a maximum of **15 days** from receiving the claim.
2. **No Court Paperwork Required:** The bank **MUST NOT** insist on production of a Succession Certificate, Letter of Administration, Court Probate, or indemnity bond from the nominee, irrespective of the amount at credit.
3. **Documents Needed:** Only (a) Original Death Certificate for verification, (b) Nominee KYC (Aadhaar & PAN), and (c) Annexure A claim form.`,
      timestamp: '14:30',
      reasoningSteps: [
        'Identified entity: Banking relationship with registered nominee',
        'Retrieved: RBI Master Circular DBOD.No.Leg.BC.95/09.07.005/2004-05',
        'Verified statutory turnaround SLA: Exactly 15 days mandate',
        'Guardrail check: Validated prohibition against demanding probate/indemnity',
      ],
      sources: [
        {
          institution: 'Reserve Bank of India (RBI)',
          title: 'Settlement of Claims of Deceased Depositor - Accounts with Nomination',
          score: 0.98,
          url: 'https://rbi.org.in',
        },
      ],
    },
  ]);

  const [activeCategory, setActiveCategory] = useState<string>('all');

  const handleSendMessage = (textToSend?: string) => {
    const messageText = textToSend || query;
    if (isTyping || !messageText.trim()) return;

    const userMsg: ChatMessage = {
      id: `msg_${Date.now()}_u`,
      sender: 'user',
      text: messageText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setChatMessages((prev) => [...prev, userMsg]);
    setQuery('');
    setIsTyping(true);

    setTimeout(() => {
      const retrieval = queryKnowledgeBase(messageText, 2);

      let agentResponseText = '';
      if (retrieval.isGrounded && retrieval.snippets.length > 0) {
        const topDoc = retrieval.snippets[0];
        agentResponseText = `Based on official guidelines from **${topDoc.institution}** regarding *${topDoc.title}*:\n\n${topDoc.content}`;
      } else {
        agentResponseText = `Our RAG safety engine did not find authoritative statutory guidance matching your specific request in the approved institutional library. To prevent hallucinations and comply with AfterCare safety guardrails, we avoid guessing and recommend escalating to your bank branch or legal counsel.`;
      }

      const agentMsg: ChatMessage = {
        id: `msg_${Date.now()}_a`,
        sender: 'agent',
        text: agentResponseText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        reasoningSteps: [
          `Query normalized & tokenized: "${messageText.slice(0, 40)}..."`,
          `Semantic cosine retrieval match: ${(retrieval.bestScore * 100).toFixed(0)}% confidence`,
          retrieval.isGrounded
            ? `Grounding enforced via ${retrieval.snippets[0].institution}`
            : 'Low confidence trigger: Activated anti-hallucination guardrail',
        ],
        sources: retrieval.snippets.map((s) => ({
          institution: s.institution,
          title: s.title,
          score: s.score || 0.85,
          url: s.sourceUrl,
        })),
      };

      setChatMessages((prev) => [...prev, agentMsg]);
      setIsTyping(false);
      setExpandedThoughtId(null);
    }, 900);
  };

  const log = React.useRef<HTMLDivElement>(null);
  React.useEffect(() => {
    if (log.current && chatMessages.length > 2) log.current.scrollTop = log.current.scrollHeight;
  }, [chatMessages, isTyping, activeSubTab]);

  const sampleQuestions = [
    'What documents are required for LIC death claim with nominee?',
    'What happens if an account has NO registered nominee?',
    'Are children personally liable to pay off deceased parent credit card debt?',
    'What form is required by SEBI to transmit mutual funds and demat shares?',
    'Can a nominee withdraw Public Provident Fund (PPF) balance?',
  ];

  const displayedDocs = OFFICIAL_KNOWLEDGE_BASE.filter((doc) => {
    if (activeCategory === 'all') return true;
    return doc.category.toLowerCase().includes(activeCategory.toLowerCase());
  });

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-teal-600" />
            <h2 className="text-lg font-bold text-slate-900">
              Claims assistant
            </h2>
            <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-teal-50 text-teal-700 border border-teal-200">
              Demo
            </span>
          </div>
          <p className="text-xs text-slate-500 max-w-2xl mt-1">
            Answers use a sample document library. Verify guidance with your institution.
          </p>
        </div>

        {/* Sub Navigation */}
        <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl text-xs">
          <button
            onClick={() => setActiveSubTab('chat')}
            className={`px-3 py-1.5 rounded-lg font-medium transition-all ${
              activeSubTab === 'chat'
                ? 'bg-white text-slate-900 font-bold shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Chat
          </button>
          <button
            onClick={() => setActiveSubTab('library')}
            className={`px-3 py-1.5 rounded-lg font-medium transition-all ${
              activeSubTab === 'library'
                ? 'bg-white text-slate-900 font-bold shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Sources ({OFFICIAL_KNOWLEDGE_BASE.length})
          </button>
        </div>
      </div>

      {/* SubTab 1: Live RAG Chat with Agent Thought Stream */}
      {activeSubTab === 'chat' && (
        <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden flex flex-col h-[clamp(400px,68dvh,780px)]">
          {/* Chat Messages Log */}
          <div ref={log} role="log" aria-label="Conversation" className="flex-1 p-3 sm:p-6 overflow-y-auto space-y-5 bg-slate-50/50">
            {chatMessages.map((msg) => {
              const isUser = msg.sender === 'user';
              const isThoughtOpen = expandedThoughtId === msg.id;

              return (
                <div
                  key={msg.id}
                  className={`flex gap-3 max-w-2xl ${isUser ? 'ml-auto flex-row-reverse' : ''}`}
                >
                  {/* Avatar */}
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 text-white ${
                      isUser ? 'bg-slate-800' : 'bg-gradient-to-tr from-teal-500 to-emerald-600 shadow-md'
                    }`}
                  >
                    {isUser ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                  </div>

                  {/* Bubble */}
                  <div className="space-y-2 min-w-0 break-words">
                    <div
                      className={`p-4 rounded-2xl text-sm leading-relaxed shadow-sm ${
                        isUser
                          ? 'bg-teal-800 text-white rounded-tr-none'
                          : 'bg-white text-slate-900 border border-slate-200 rounded-tl-none space-y-2'
                      }`}
                    >
                      <p className="whitespace-pre-line font-sans">{msg.text}</p>
                    </div>

                    {/* Agent Thought Accordion & Citations */}
                    {!isUser && msg.reasoningSteps && (
                      <div className="bg-white border border-slate-200/80 rounded-xl overflow-hidden shadow-xs text-xs">
                        <button
                          onClick={() => setExpandedThoughtId(isThoughtOpen ? null : msg.id)}
                          className="w-full px-3.5 py-2 flex items-center justify-between text-slate-500 hover:bg-slate-50 font-medium text-[11px]"
                        >
                          <span className="flex items-center gap-1.5 font-bold text-slate-700">
                            <Sparkles className="w-3.5 h-3.5 text-teal-600" />
                            <span>RAG Agent Thought Trace ({msg.reasoningSteps.length} steps)</span>
                          </span>
                          {isThoughtOpen ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                        </button>

                        {isThoughtOpen && (
                          <div className="p-3 bg-slate-900 text-slate-300 font-mono text-[10px] space-y-1.5 border-t border-slate-800">
                            {msg.reasoningSteps.map((step, i) => (
                              <div key={i} className="flex items-start gap-1.5">
                                <span className="text-teal-400 font-bold">›</span>
                                <span>{step}</span>
                              </div>
                            ))}

                            {msg.sources && msg.sources.length > 0 && (
                              <div className="pt-2 mt-2 border-t border-slate-800 space-y-1 font-sans">
                                <span className="text-slate-400 block font-semibold text-[10px] uppercase">
                                  Grounding Citations:
                                </span>
                                {msg.sources.map((src, i) => (
                                  <div key={i} className="flex items-center justify-between text-[11px] text-teal-300">
                                    <span>• {src.title}</span>
                                    <span className="font-mono text-emerald-400">
                                      {(src.score * 100).toFixed(0)}% match
                                    </span>
                                  </div>
                                ))}
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}

            {isTyping && (
              <div className="flex gap-3 max-w-md">
                <div className="w-8 h-8 rounded-full bg-teal-600 text-white flex items-center justify-center">
                  <Bot className="w-4 h-4 animate-bounce" />
                </div>
                <div className="p-3 rounded-2xl bg-white border border-slate-200 text-xs text-slate-500 italic">
                  Researching official institutional repositories...
                </div>
              </div>
            )}
          </div>

          {/* Quick Suggestion Chips */}
          <div className="px-6 py-2 bg-slate-50 border-t border-slate-200 flex items-center gap-1.5 overflow-x-auto text-[11px]">
            <span className="text-slate-400 font-semibold shrink-0">Try:</span>
            {sampleQuestions.map((sq, idx) => (
              <button
                key={idx} title={sq} disabled={isTyping}
                onClick={() => handleSendMessage(sq)}
                className="shrink-0 bg-white border border-slate-200 hover:border-teal-500 hover:text-teal-700 px-2.5 py-1 rounded-lg text-slate-600 transition-all truncate max-w-[280px]"
              >
                {sq}
              </button>
            ))}
          </div>

          {/* Chat Input Bar */}
          <div className="p-4 bg-white border-t border-slate-200 flex items-center gap-2">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
              aria-label="Question" placeholder="Ask about a claim…"
              className="flex-1 min-w-0 px-4 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition-all bg-slate-50"
            />
            <button
              disabled={isTyping || !query.trim()} aria-label="Send question" onClick={() => handleSendMessage()}
              className="px-4 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-500 text-white font-bold text-xs shadow-md transition-all flex items-center gap-1.5 shrink-0"
            >
              <span className="hidden sm:inline">Send</span>
              <Send className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* SubTab 2: Statutory Library */}
      {activeSubTab === 'library' && (
        <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h3 className="text-sm font-bold text-slate-900">
                Official Institutional Circulars ({displayedDocs.length})
              </h3>
              <p className="text-xs text-slate-500">
                Curated statutory guidance from official regulators in India.
              </p>
            </div>

            <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl text-xs">
              {['all', 'Banking', 'Insurance', 'Investments', 'Loans'].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-2.5 py-1 rounded-lg capitalize font-medium transition-all ${
                    activeCategory === cat
                      ? 'bg-white text-slate-900 font-semibold shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {displayedDocs.map((doc) => (
              <div
                key={doc.id}
                className="p-5 rounded-2xl border border-slate-200 bg-slate-50/40 hover:bg-white hover:shadow-sm transition-all space-y-3 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-1 mb-1">
                    <span className="text-[10px] font-bold uppercase tracking-wider bg-teal-50 text-teal-700 px-2 py-0.5 rounded border border-teal-200">
                      {doc.category}
                    </span>
                    <span className="text-[10px] font-mono text-slate-400">{doc.institution}</span>
                  </div>

                  <h4 className="text-xs font-bold text-slate-900">{doc.title}</h4>
                  <p className="text-[11px] text-slate-600 mt-2 whitespace-pre-line leading-relaxed font-sans">
                    {doc.content}
                  </p>
                </div>

                {doc.sourceUrl && (
                  <div className="pt-3 border-t border-slate-200/80 flex items-center justify-between text-[11px]">
                    <span className="text-slate-400 font-mono">Regulatory Ref</span>
                    <a
                      href={doc.sourceUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-teal-600 hover:text-teal-700 flex items-center gap-1 font-semibold"
                    >
                      <span>Official Link</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
