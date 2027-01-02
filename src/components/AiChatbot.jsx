import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Bot, Send, Sparkles, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useSiteContent } from '../context/SiteContentContext';
import { saveChatLog } from '../utils/api';

function getChatSessionId() {
  try {
    let id = sessionStorage.getItem('mpi_chat_session_id');
    if (!id) {
      id = `chat-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      sessionStorage.setItem('mpi_chat_session_id', id);
    }
    return id;
  } catch {
    return `chat-${Date.now()}`;
  }
}

function buildReply(query, isHi, contactEmail, contactPhone) {
  const q = query.toLowerCase();

  if (q.includes('join') || q.includes('जुड़') || q.includes('volunteer') || q.includes('सदस्य')) {
    return {
      text: isHi
        ? 'आप “अभियान से जुड़ें” पेज पर जाकर अपना नाम, शहर, मोबाइल नंबर और रुचि भरकर आसानी से स्वयंसेवक या सदस्य के रूप में जुड़ सकते हैं।'
        : 'You can join as a volunteer or supporter by filling out the simple form on our Join Us page.',
      link: { to: '/join-us', label: isHi ? 'अभियान से जुड़ें →' : 'Go to Join Us →' },
    };
  }

  if (q.includes('modi ansh') || q.includes('मोदी अंश') || q.includes('सिद्धांत') || q.includes('principle')) {
    return {
      text: isHi
        ? 'मोदी अंश Mission Protect India की एक राष्ट्रीय वैचारिक पहल है, जो सात मूल सिद्धांतों—सनातन सभ्यतागत चेतना, सर्वधर्म सम्मान, सामाजिक न्याय, राष्ट्र प्रथम, राष्ट्रीय सुरक्षा, समग्र विकास और वैश्विक नेतृत्व—पर आधारित है।'
        : 'Modi Ansh is Mission Protect India’s ideological benchmark built on seven core principles: Sanatan consciousness, respect for all faiths, social justice, Nation First, national security, development, and global leadership.',
      link: { to: '/modi-ansh', label: isHi ? 'मोदी अंश पढ़ें →' : 'Explore Modi Ansh →' },
    };
  }

  if (q.includes('amit shah') || q.includes('अमित शाह') || q.includes('honouree') || q.includes('सम्मान')) {
    return {
      text: isHi
        ? 'माननीय श्री अमित शाह जी को Mission Protect India द्वारा प्रथम मोदी अंश सम्मानित व्यक्ति (First Honouree) के रूप में चुना गया है। यह संगठन का स्वतंत्र वैचारिक निर्णय है।'
        : 'Shri Amit Shah Ji has been recognized by Mission Protect India as the First Modi Ansh Honouree—an independent organizational decision.',
      link: { to: '/modi-ansh', label: isHi ? 'विवरण देखें →' : 'View Details →' },
    };
  }

  if (q.includes('security') || q.includes('सुरक्षा') || q.includes('cyber') || q.includes('साइबर') || q.includes('सीमा')) {
    return {
      text: isHi
        ? 'राष्ट्रीय सुरक्षा सेक्शन में सीमा सुरक्षा सम्मान, साइबर व डिजिटल सुरक्षा जागरूकता, आपदा प्रबंधन तैयारी और नागरिकों की भूमिका के बारे में जानकारी दी गई है।'
        : 'Our National Security section covers border vigilance respect, cyber safety awareness, disaster readiness, and the role of citizens.',
      link: { to: '/national-security', label: isHi ? 'राष्ट्रीय सुरक्षा देखें →' : 'National Security →' },
    };
  }

  if (q.includes('campaign') || q.includes('अभियान') || q.includes('गतिविधि') || q.includes('modi lao') || q.includes('मोदी लाओ')) {
    return {
      text: isHi
        ? 'हमारे प्रमुख अभियानों में मोदी लाओ देश बचाओ अभियान, राष्ट्रीय सुरक्षा जागरूकता, राष्ट्र प्रथम, सामाजिक सद्भाव एवं न्याय और रक्तदान, वृक्षारोपण व स्वच्छता जैसे सेवा कार्य शामिल हैं।'
        : 'Key campaigns include Modi Lao Desh Bachao, National Security Awareness, Nation First, Social Harmony & Justice, and social service drives.',
      link: { to: '/campaigns', label: isHi ? 'अभियान देखें →' : 'View Campaigns →' },
    };
  }

  if (q.includes('contact') || q.includes('संपर्क') || q.includes('phone') || q.includes('email') || q.includes('नंबर')) {
    return {
      text: isHi
        ? `आप हमसे ईमेल (${contactEmail}) या फ़ोन (${contactPhone}) पर संपर्क कर सकते हैं, या संपर्क पेज पर संदेश भेज सकते हैं।`
        : `You can reach us at ${contactEmail} or ${contactPhone}, or send a message on the Contact page.`,
      link: { to: '/contact', label: isHi ? 'संपर्क करें →' : 'Contact Us →' },
    };
  }

  if (q.includes('about') || q.includes('क्या है') || q.includes('परिचय') || q.includes('mission protect')) {
    return {
      text: isHi
        ? 'Mission Protect India एक राष्ट्रहित केंद्रित सामाजिक एवं वैचारिक पहल है, जो राष्ट्रीय सुरक्षा, एकता, सांस्कृतिक विरासत, सामाजिक न्याय और समग्र विकास के प्रति जन-जागरूकता बढ़ाने का कार्य करती है।'
        : 'Mission Protect India is a nation-first social and ideological initiative dedicated to national security awareness, unity, cultural heritage, social justice, and development.',
      link: { to: '/about', label: isHi ? 'हमारे बारे में →' : 'About Us →' },
    };
  }

  return {
    text: isHi
      ? 'धन्यवाद! आप Mission Protect India, मोदी अंश, राष्ट्रीय सुरक्षा, अभियानों, मीडिया गैलरी या अभियान से जुड़ने से जुड़ा कोई भी प्रश्न पूछ सकते हैं।'
      : 'Thank you! Feel free to ask anything about Mission Protect India, Modi Ansh, National Security, Campaigns, or how to Join Us.',
    link: { to: '/about', label: isHi ? 'और जानें →' : 'Learn More →' },
  };
}

export function AiChatbot() {
  const { lang } = useLanguage();
  const isHi = lang === 'hi';
  const { content } = useSiteContent();
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState(() => [
    {
      id: 'welcome',
      role: 'bot',
      text: isHi
        ? 'नमस्ते! मैं Mission Protect India का AI सहायक हूँ। आप संगठन, अभियानों, मोदी अंश या जुड़ने से जुड़ा कोई भी सवाल पूछ सकते हैं।'
        : 'Hello! I am the Mission Protect India AI Assistant. Ask me anything about our mission, campaigns, Modi Ansh, or joining us.',
    },
  ]);
  const listRef = useRef(null);

  useEffect(() => {
    if (listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [messages, open]);

  const suggestions = isHi
    ? [
        'Mission Protect India क्या है?',
        'मोदी अंश क्या है?',
        'अभियान से कैसे जुड़ें?',
        'संपर्क नंबर व ईमेल?',
      ]
    : [
        'What is Mission Protect India?',
        'What is Modi Ansh?',
        'How to join campaign?',
        'Contact details?',
      ];

  function sendQuery(text) {
    const trimmed = text.trim();
    if (!trimmed) return;

    const userMsg = { id: `u-${Date.now()}`, role: 'user', text: trimmed };
    const reply = buildReply(
      trimmed,
      isHi,
      content.settings.contactEmail,
      content.settings.contactPhone
    );
    const botMsg = {
      id: `b-${Date.now() + 1}`,
      role: 'bot',
      text: reply.text,
      link: reply.link,
    };

    setMessages((prev) => [...prev, userMsg, botMsg]);
    setInput('');

    saveChatLog({
      sessionId: getChatSessionId(),
      userMessage: trimmed,
      botReply: reply.text,
      lang: isHi ? 'hi' : 'en',
      pagePath: pathname,
    }).catch(() => {});
  }

  function handleSubmit(e) {
    e.preventDefault();
    sendQuery(input);
  }

  return (
    <div className="fixed bottom-4 right-4 z-50 sm:bottom-5 sm:right-5">
      {open && (
        <div className="mb-3 flex h-[430px] w-[calc(100vw-2rem)] max-w-[370px] flex-col overflow-hidden rounded-3xl border border-stone-200 bg-white shadow-2xl">
          {/* Chatbot Header */}
          <div className="flex items-center justify-between bg-[#1C1917] px-4 py-3 text-white">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#E86B12] text-white">
                <Bot className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="text-sm font-black leading-tight">
                  {isHi ? 'MPI AI सहायक' : 'MPI AI Assistant'}
                </p>
                <p className="flex items-center gap-1.5 text-[10px] font-semibold text-emerald-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  <span>{isHi ? 'ऑनलाइन • कोई भी प्रश्न पूछें' : 'Online • Ask anything'}</span>
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close AI Chatbot"
              className="rounded-lg p-1.5 text-stone-300 transition-colors hover:bg-white/10 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Messages List */}
          <div ref={listRef} className="flex-1 space-y-3 overflow-y-auto bg-stone-50 p-4">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed shadow-2xs sm:text-[13px] ${
                    msg.role === 'user'
                      ? 'rounded-br-sm bg-[#E86B12] font-medium text-white'
                      : 'rounded-bl-sm border border-stone-200 bg-white text-[#1C1917]'
                  }`}
                >
                  <p>{msg.text}</p>
                  {msg.link && (
                    <Link
                      to={msg.link.to}
                      onClick={() => setOpen(false)}
                      className="mt-2 inline-block font-bold text-[#096817] underline hover:text-[#E86B12]"
                    >
                      {msg.link.label}
                    </Link>
                  )}
                </div>
              </div>
            ))}

            {/* Quick Suggestions */}
            <div className="flex flex-wrap gap-1.5 pt-1">
              {suggestions.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => sendQuery(s)}
                  className="rounded-full border border-stone-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-[#1C1917] transition-colors hover:border-[#E86B12] hover:text-[#E86B12]"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          {/* Input Box */}
          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2 border-t border-stone-200 bg-white p-3"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={isHi ? 'अपना प्रश्न लिखें...' : 'Type your question...'}
              className="flex-1 rounded-xl border border-stone-200 bg-stone-50 px-3.5 py-2 text-xs text-[#1C1917] focus:border-[#E86B12] focus:bg-white focus:outline-none"
            />
            <button
              type="submit"
              aria-label="Send question"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#096817] text-white transition-colors hover:bg-[#E86B12]"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>
      )}

      {/* Floating AI Chatbot Toggle Button */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label={open ? 'Close AI Chatbot' : 'Open AI Chatbot'}
        className="inline-flex items-center gap-2 rounded-full bg-[#1C1917] px-4 py-3 text-xs font-bold text-white shadow-xl ring-2 ring-[#E86B12] transition-transform hover:scale-105 hover:bg-[#E86B12] sm:text-sm"
      >
        {open ? (
          <X className="h-4 w-4" aria-hidden="true" />
        ) : (
          <Sparkles className="h-4 w-4 text-[#E86B12]" aria-hidden="true" />
        )}
        <span>{isHi ? 'AI सहायक' : 'Ask AI'}</span>
      </button>
    </div>
  );
}
