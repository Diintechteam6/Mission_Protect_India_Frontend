import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  Bot,
  Camera,
  CheckCircle2,
  Database,
  ExternalLink,
  Eye,
  EyeOff,
  Flag,
  Home,
  LayoutDashboard,
  Lock,
  LogOut,
  Mail,
  Menu,
  MessageSquare,
  Newspaper,
  Plus,
  RotateCcw,
  Search,
  Settings,
  Shield,
  Trash2,
  Users,
  X,
} from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta';
import { useLanguage } from '../context/LanguageContext';
import { useSiteContent } from '../context/SiteContentContext';
import {
  checkBackendHealth,
  deleteChatLog,
  deleteContactMessage,
  deleteJoinEnquiry,
  fetchChatLogs,
  fetchContactMessages,
  fetchJoinEnquiries,
} from '../utils/api';

const ADMIN_EMAIL = 'admin@missionprotectindia.org';
const ADMIN_PASS = (import.meta.env.VITE_ADMIN_PASSCODE || 'MPI@2027').trim();
const SESSION_KEY = 'mpi_admin_authenticated';

export function AdminPage() {
  useLanguage();
  const isHi = false;
  const {
    content,
    updateSettings,
    updatePageImage,
    updateHero,
    addNewsItem,
    deleteNewsItem,
    addGalleryPhoto,
    deleteGalleryPhoto,
    resetToDefaults,
  } = useSiteContent();

  usePageMeta('Admin Panel | Mission Protect India', 'Manage website content, enquiries, and settings.');

  const [authed, setAuthed] = useState(() => sessionStorage.getItem(SESSION_KEY) === '1');
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPass, setLoginPass] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [loginError, setLoginError] = useState('');

  const [activeTab, setActiveTab] = useState('overview');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [health, setHealth] = useState({ status: 'checking', database: 'checking' });
  const [joins, setJoins] = useState([]);
  const [contacts, setContacts] = useState([]);
  const [chats, setChats] = useState([]);
  const [loadingData, setLoadingData] = useState(false);
  const [apiError, setApiError] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [toast, setToast] = useState('');

  // Controlled local forms for Home Hero & Settings
  const [heroForm, setHeroForm] = useState(content.hero);
  const [settingsForm, setSettingsForm] = useState(content.settings);

  // New News Item Form
  const [newsForm, setNewsForm] = useState({
    titleHi: '',
    titleEn: '',
    subHi: '',
    subEn: '',
    tagHi: 'ताज़ा अपडेट',
    tagEn: 'Latest Update',
    src: '/images/home/leadership-parliament.jpg',
    link: '/campaigns',
    accent: 'bg-[#E86B12]',
  });

  // New Gallery Photo Form
  const [photoForm, setPhotoForm] = useState({
    titleHi: '',
    titleEn: '',
    category: 'Campaigns',
    imageUrl: '/images/campaign/campaign-1.jpg',
  });

  useEffect(() => {
    setHeroForm(content.hero);
    setSettingsForm(content.settings);
  }, [content.hero, content.settings]);

  function showToast(msg) {
    setToast(msg);
    setTimeout(() => setToast(''), 3000);
  }

  function handleImageFilePick(e, onSuccess) {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
      showToast(isHi ? 'कृपया 2MB से छोटी इमेज चुनें।' : 'Please choose an image under 2MB.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onSuccess(reader.result);
      }
    };
    reader.readAsDataURL(file);
  }

  async function loadBackendData() {
    setLoadingData(true);
    setApiError('');
    try {
      const [h, j, c, ch] = await Promise.all([
        checkBackendHealth().catch(() => ({ status: 'offline', database: 'disconnected' })),
        fetchJoinEnquiries().catch((e) => {
          setApiError(e.message);
          return [];
        }),
        fetchContactMessages().catch((e) => {
          setApiError(e.message);
          return [];
        }),
        fetchChatLogs().catch(() => []),
      ]);
      setHealth(h);
      setJoins(j);
      setContacts(c);
      setChats(ch);
    } finally {
      setLoadingData(false);
    }
  }

  useEffect(() => {
    if (authed) {
      loadBackendData();
    }
  }, [authed]);

  function handleLogin(e) {
    e.preventDefault();
    if (loginEmail.trim().toLowerCase() === ADMIN_EMAIL && loginPass.trim() === ADMIN_PASS) {
      sessionStorage.setItem(SESSION_KEY, '1');
      setAuthed(true);
      setLoginError('');
    } else {
      setLoginError(isHi ? 'गलत ईमेल या पासकोड। कृपया पुनः प्रयास करें।' : 'Invalid email or passcode.');
    }
  }

  function handleDemoFill() {
    setLoginEmail(ADMIN_EMAIL);
    setLoginPass(ADMIN_PASS);
    setLoginError('');
  }

  function handleLogout() {
    sessionStorage.removeItem(SESSION_KEY);
    setAuthed(false);
  }

  async function handleDeleteJoin(id) {
    try {
      await deleteJoinEnquiry(id);
      setJoins((prev) => prev.filter((item) => item._id !== id));
      showToast(isHi ? 'आवेदन हटाया गया।' : 'Enquiry deleted.');
    } catch (err) {
      showToast(err.message);
    }
  }

  async function handleDeleteContact(id) {
    try {
      await deleteContactMessage(id);
      setContacts((prev) => prev.filter((item) => item._id !== id));
      showToast(isHi ? 'संदेश हटाया गया।' : 'Message deleted.');
    } catch (err) {
      showToast(err.message);
    }
  }

  async function handleDeleteChatSession(ids) {
    try {
      await Promise.all(ids.map((id) => deleteChatLog(id)));
      setChats((prev) => prev.filter((item) => !ids.includes(item._id)));
      showToast('Conversation deleted.');
    } catch (err) {
      showToast(err.message);
    }
  }

  function handleSaveHero(e) {
    e.preventDefault();
    updateHero(heroForm);
    showToast(isHi ? 'होम पेज हीरो अपडेट हो गया!' : 'Home Hero updated!');
  }

  function handleAddNews(e) {
    e.preventDefault();
    if (!newsForm.titleHi.trim()) return;
    addNewsItem({
      ...newsForm,
      titleEn: newsForm.titleEn.trim() || newsForm.titleHi,
      subEn: newsForm.subEn.trim() || newsForm.subHi,
    });
    setNewsForm({
      titleHi: '',
      titleEn: '',
      subHi: '',
      subEn: '',
      tagHi: 'ताज़ा अपडेट',
      tagEn: 'Latest Update',
      src: '/images/home/leadership-parliament.jpg',
      link: '/campaigns',
      accent: 'bg-[#E86B12]',
    });
    showToast(isHi ? 'नया समाचार जोड़ा गया!' : 'News item added!');
  }

  function handleAddPhoto(e) {
    e.preventDefault();
    if (!photoForm.titleHi.trim() || !photoForm.imageUrl.trim()) return;
    const labelMap = {
      Campaigns: { hi: 'अभियान एवं रैली', en: 'Campaigns' },
      Events: { hi: 'सम्मेलन एवं संवाद', en: 'Events & Dialogue' },
      Security: { hi: 'राष्ट्रीय सुरक्षा', en: 'National Security' },
      Service: { hi: 'सामाजिक सेवा', en: 'Social Service' },
    };
    const cat = labelMap[photoForm.category] || labelMap.Campaigns;
    addGalleryPhoto({
      ...photoForm,
      titleEn: photoForm.titleEn.trim() || photoForm.titleHi,
      categoryLabelHi: cat.hi,
      categoryLabelEn: cat.en,
    });
    setPhotoForm({
      titleHi: '',
      titleEn: '',
      category: 'Campaigns',
      imageUrl: '/images/campaign/campaign-1.jpg',
    });
    showToast(isHi ? 'गैलरी में फ़ोटो जोड़ी गई!' : 'Photo added to gallery!');
  }

  function handleSaveSettings(e) {
    e.preventDefault();
    updateSettings(settingsForm);
    showToast(isHi ? 'वेबसाइट सेटिंग्स सहेजी गईं!' : 'Site settings saved!');
  }

  const filteredJoins = joins.filter((j) =>
    `${j.fullName} ${j.city} ${j.state} ${j.email} ${j.mobile}`
      .toLowerCase()
      .includes(searchQuery.toLowerCase())
  );

  const filteredContacts = contacts.filter((c) =>
    `${c.name} ${c.email} ${c.subject} ${c.message}`
      .toLowerCase()
      .includes(searchQuery.toLowerCase())
  );

  const filteredChats = chats.filter((ch) =>
    `${ch.question || ''} ${ch.reply || ''} ${ch.pagePath || ''}`
      .toLowerCase()
      .includes(searchQuery.toLowerCase())
  );

  const chatSessions = Object.values(
    filteredChats.reduce((acc, item) => {
      const key = item.sessionId || item._id;
      if (!acc[key]) {
        acc[key] = {
          sessionId: key,
          lang: item.lang || 'hi',
          pagePath: item.pagePath || '/',
          latestAt: item.createdAt,
          messages: [],
        };
      }
      acc[key].messages.push(item);
      if (new Date(item.createdAt) > new Date(acc[key].latestAt)) {
        acc[key].latestAt = item.createdAt;
      }
      return acc;
    }, {})
  ).map((sess) => ({
    ...sess,
    messages: [...sess.messages].sort(
      (a, b) => new Date(a.createdAt) - new Date(b.createdAt)
    ),
  }));

  if (!authed) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F7F3EB] p-4 sm:p-6">
        <div className="grid w-full max-w-4xl overflow-hidden rounded-3xl bg-white shadow-2xl md:grid-cols-2">
          {/* Left Side: Clean India Image with Minimal Top Badges */}
          <div className="relative min-h-[220px] overflow-hidden bg-[#1C1917] md:min-h-[500px]">
            <img
              src="/images/about/about-parliament-flag.jpg"
              alt={isHi ? 'भारतीय संसद भवन और तिरंगा' : 'Indian Parliament and Tricolour'}
              className="absolute inset-0 h-full w-full object-cover object-center"
            />
            <div
              className="absolute inset-0 bg-gradient-to-b from-black/55 via-transparent to-black/25"
              aria-hidden="true"
            />

            <div className="relative z-10 flex items-center justify-end p-5">
              <span className="rounded-full bg-[#E86B12] px-3 py-1 text-[11px] font-bold text-white shadow-sm">
                Admin Panel
              </span>
            </div>
          </div>

          {/* Right Side: Minimal Clean Login Form */}
          <div className="flex flex-col justify-center bg-white p-7 sm:p-10">
            <div className="mx-auto w-full max-w-sm">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-16 shrink-0 items-center justify-center overflow-hidden">
                  <img
                    src="/images/mpi-logo.png"
                    alt="Mission Protect India"
                    className="h-full w-full scale-[1.75] object-contain"
                  />
                </div>
                <span className="font-heading text-base font-black text-[#1C1917]">
                  Mission Protect India
                </span>
              </div>

              <h1 className="mt-3 font-heading text-2xl font-black text-[#1C1917]">
                {isHi ? 'एडमिन लॉगिन' : 'Admin Sign In'}
              </h1>
              <p className="mt-1 text-xs text-stone-500">
                {isHi ? 'वेबसाइट प्रबंधन के लिए लॉगिन करें।' : 'Sign in to manage your website.'}
              </p>

              <form onSubmit={handleLogin} autoComplete="off" className="mt-6 space-y-4">
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-stone-600">
                    {isHi ? 'एडमिन ईमेल' : 'Admin Email'}
                  </label>
                  <div className="relative mt-1.5">
                    <Mail className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-stone-400" />
                    <input
                      type="email"
                      name="mpi_admin_email"
                      autoComplete="off"
                      required
                      value={loginEmail}
                      onChange={(e) => setLoginEmail(e.target.value)}
                      placeholder="admin@missionprotectindia.org"
                      className="w-full rounded-xl border border-stone-200 bg-stone-50 py-2.5 pl-10 pr-3.5 text-sm text-[#1C1917] focus:border-[#E86B12] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#E86B12]/15"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-stone-600">
                    {isHi ? 'पासकोड' : 'Password'}
                  </label>
                  <div className="relative mt-1.5">
                    <Lock className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-stone-400" />
                    <input
                      type={showPass ? 'text' : 'password'}
                      name="mpi_admin_pass"
                      autoComplete="new-password"
                      required
                      value={loginPass}
                      onChange={(e) => setLoginPass(e.target.value)}
                      placeholder="••••••••"
                      className="w-full rounded-xl border border-stone-200 bg-stone-50 py-2.5 pl-10 pr-10 text-sm text-[#1C1917] focus:border-[#E86B12] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#E86B12]/15"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPass((p) => !p)}
                      aria-label={showPass ? 'Hide passcode' : 'Show passcode'}
                      className="absolute right-3 top-2.5 text-stone-400 hover:text-[#1C1917]"
                    >
                      {showPass ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                </div>

                {loginError && (
                  <p className="rounded-xl bg-red-50 px-3 py-2 text-xs font-semibold text-red-700">
                    {loginError}
                  </p>
                )}

                <button
                  type="submit"
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#C25410] px-5 py-2.5 text-sm font-bold text-white shadow-md transition-colors hover:bg-[#E86B12]"
                >
                  <Lock className="h-4 w-4" />
                  <span>{isHi ? 'लॉगिन करें' : 'Login'}</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const tabs = [
    { id: 'overview', label: isHi ? 'डैशबोर्ड' : 'Dashboard', icon: LayoutDashboard },
    { id: 'joins', label: isHi ? 'जुड़ें आवेदन' : 'Join Enquiries', badge: joins.length, icon: Users },
    { id: 'contacts', label: isHi ? 'संपर्क संदेश' : 'Contact Messages', badge: contacts.length, icon: MessageSquare },
    { id: 'chats', label: 'AI Chat Logs', badge: chatSessions.length, icon: Bot },
    { id: 'home', label: isHi ? 'होम' : 'Home', icon: Home },
    { id: 'images', label: isHi ? 'पेज इमेज मैनेजर' : 'Page Images', icon: Camera },
    { id: 'gallery', label: isHi ? 'मीडिया गैलरी' : 'Media Gallery', icon: Newspaper },
    { id: 'settings', label: isHi ? 'सेटिंग्स' : 'Settings', icon: Settings },
  ];

  const activeTabInfo = tabs.find((t) => t.id === activeTab) || tabs[0];

  return (
    <div className="flex h-screen overflow-hidden bg-[#FAF8F5]">
      {/* Mobile Sidebar Backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/55 backdrop-blur-xs lg:hidden"
          onClick={() => setSidebarOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Left Fixed Charcoal Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 shrink-0 flex-col justify-between border-r border-stone-800 bg-[#1C1917] text-white transition-transform duration-300 lg:static lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div>
          <div className="h-1 w-full bg-gradient-to-r from-[#E86B12] via-white to-[#096817]" />
          {/* Sidebar Brand Header */}
          <div className="flex items-center justify-between border-b border-stone-200 bg-white px-4 py-3">
            <div className="flex min-w-0 items-center gap-2.5">
              <div className="flex h-10 w-14 shrink-0 items-center justify-center overflow-hidden">
                <img
                  src="/images/mpi-logo.png"
                  alt="Mission Protect India"
                  className="h-full w-full scale-[1.85] object-contain"
                />
              </div>
              <div className="min-w-0">
                <p className="truncate font-heading text-xs font-black tracking-tight text-[#1C1917]">
                  Mission Protect India
                </p>
                <p className="text-[10px] font-bold uppercase tracking-wider text-[#E86B12]">
                  Admin Panel
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setSidebarOpen(false)}
              className="rounded-lg p-1 text-stone-500 hover:bg-stone-100 hover:text-[#1C1917] lg:hidden"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Sidebar Nav Items (without Settings) */}
          <nav className="space-y-1.5 px-3 py-5" aria-label="Admin sidebar navigation">
            {tabs
              .filter((tab) => tab.id !== 'settings')
              .map((tab) => {
                const Icon = tab.icon;
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => {
                      setActiveTab(tab.id);
                      setSidebarOpen(false);
                    }}
                    className={`flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-xs font-bold transition-all sm:text-sm ${
                      active
                        ? 'bg-[#E86B12] text-white shadow-lg shadow-[#E86B12]/30'
                        : 'text-stone-300 hover:bg-stone-800/80 hover:text-white'
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <Icon className="h-4 w-4 shrink-0" />
                      <span>{tab.label}</span>
                    </span>
                    {typeof tab.badge === 'number' && (
                      <span
                        className={`rounded-full px-2 py-0.5 text-[10px] font-black ${
                          active ? 'bg-white text-[#E86B12]' : 'bg-stone-800 text-stone-300'
                        }`}
                      >
                        {tab.badge}
                      </span>
                    )}
                  </button>
                );
              })}
          </nav>
        </div>

        {/* Sidebar Bottom: Settings Button */}
        <div className="border-t border-stone-800 p-4">
          <button
            type="button"
            onClick={() => {
              setActiveTab('settings');
              setSidebarOpen(false);
            }}
            className={`flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-left text-xs font-bold transition-all sm:text-sm ${
              activeTab === 'settings'
                ? 'bg-[#E86B12] text-white shadow-lg shadow-[#E86B12]/30'
                : 'border border-stone-700 bg-stone-800/70 text-stone-200 hover:bg-stone-800 hover:text-white'
            }`}
          >
            <Settings className="h-4 w-4 shrink-0" />
            <span>{isHi ? 'सेटिंग्स' : 'Settings'}</span>
          </button>
        </div>
      </aside>

      {/* Right Main Dashboard Area */}
      <div className="flex h-full min-w-0 flex-1 flex-col overflow-hidden">
        {/* Fixed Top Header Bar */}
        <header className="z-30 flex shrink-0 items-center justify-between gap-4 border-b border-stone-200 bg-white/95 px-4 py-3.5 backdrop-blur-md sm:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="rounded-xl border border-stone-200 bg-stone-50 p-2 text-[#1C1917] hover:border-[#E86B12] lg:hidden"
              aria-label="Open admin menu"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div>
              <h1 className="font-heading text-lg font-black text-[#1C1917] sm:text-xl">
                {activeTabInfo.label}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#096817] px-3.5 py-2 text-xs font-bold text-white shadow-sm transition-colors hover:bg-[#E86B12]"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              <span>{isHi ? 'वेबसाइट देखें' : 'View Site'}</span>
            </Link>
          </div>
        </header>

        {/* Scrollable Dashboard Workspace Content */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-8">
          {toast && (
            <div className="mb-5 flex items-center gap-2 rounded-2xl border border-green-200 bg-[#E8F5EA] px-4 py-3 text-sm font-bold text-[#096817] shadow-sm">
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              <span>{toast}</span>
            </div>
          )}

          {/* Tab Content */}
          <div>
          {/* 1. OVERVIEW */}
          {activeTab === 'overview' && (
            <div className="space-y-6">
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-stone-500">Join Enquiries</span>
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-orange-50 text-[#E86B12]">
                      <Users className="h-4 w-4" />
                    </span>
                  </div>
                  <p className="mt-2 font-heading text-2xl font-black text-[#1C1917]">{joins.length}</p>
                  <p className="mt-1 text-xs text-stone-500">MongoDB Records</p>
                </div>

                <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-stone-500">Contact Messages</span>
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-green-50 text-[#096817]">
                      <Mail className="h-4 w-4" />
                    </span>
                  </div>
                  <p className="mt-2 font-heading text-2xl font-black text-[#1C1917]">{contacts.length}</p>
                  <p className="mt-1 text-xs text-stone-500">MongoDB Records</p>
                </div>

                <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-stone-500">AI Chat Logs</span>
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-green-50 text-[#096817]">
                      <Bot className="h-4 w-4" />
                    </span>
                  </div>
                  <p className="mt-2 font-heading text-2xl font-black text-[#1C1917]">{chatSessions.length}</p>
                  <p className="mt-1 text-xs text-stone-500">User Sessions</p>
                </div>

                <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-stone-500">News & Gallery</span>
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-orange-50 text-[#E86B12]">
                      <Newspaper className="h-4 w-4" />
                    </span>
                  </div>
                  <p className="mt-2 font-heading text-2xl font-black text-[#1C1917]">
                    {content.latestNews.length} / {content.galleryPhotos.length}
                  </p>
                  <p className="mt-1 text-xs text-stone-500">Live Website Items</p>
                </div>
              </div>

              {apiError && (
                <div className="rounded-2xl border border-orange-200 bg-orange-50 p-4 text-xs font-semibold text-orange-800">
                  Backend Note: {apiError}
                </div>
              )}

              <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-xs">
                <h2 className="font-heading text-lg font-black text-[#1C1917]">
                  {isHi ? 'सभी वेबसाइट पेज (Quick Links)' : 'All Website Pages'}
                </h2>
                <div className="mt-4 grid gap-3 sm:grid-cols-3 lg:grid-cols-4">
                  {[
                    { path: '/', label: 'Home Page' },
                    { path: '/about', label: 'About Us' },
                    { path: '/campaigns', label: 'Campaigns & Activities' },
                    { path: '/modi-ansh', label: 'Modi Ansh' },
                    { path: '/national-security', label: 'National Security' },
                    { path: '/media', label: 'Media Gallery' },
                    { path: '/privacy-policy', label: 'Privacy Policy' },
                    { path: '/contact', label: 'Contact Us' },
                  ].map((p) => (
                    <Link
                      key={p.path}
                      to={p.path}
                      className="flex items-center justify-between rounded-xl border border-stone-200 bg-stone-50 px-4 py-3 text-xs font-bold text-[#1C1917] transition-colors hover:border-[#E86B12] hover:bg-orange-50 hover:text-[#E86B12]"
                    >
                      <span>{p.label}</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* 2. JOIN ENQUIRIES */}
          {activeTab === 'joins' && (
            <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-xs">
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <h2 className="font-heading text-xl font-black text-[#1C1917]">
                  {isHi ? 'अभियान से जुड़ने वाले आवेदन (Join Enquiries)' : 'Join Enquiries'}
                </h2>
                <div className="relative w-full sm:w-72">
                  <Search className="absolute left-3 top-2.5 h-4 w-4 text-stone-400" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={isHi ? 'नाम, शहर या नंबर खोजें...' : 'Search name, city, phone...'}
                    className="w-full rounded-xl border border-stone-200 bg-stone-50 py-2 pl-9 pr-3 text-xs focus:border-[#E86B12] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              {filteredJoins.length === 0 ? (
                <p className="py-8 text-center text-sm text-stone-500">
                  {isHi ? 'कोई आवेदन उपलब्ध नहीं है।' : 'No enquiries found.'}
                </p>
              ) : (
                <div className="grid gap-4 md:grid-cols-2">
                  {filteredJoins.map((item) => (
                    <div
                      key={item._id}
                      className="flex flex-col justify-between rounded-2xl border border-stone-200 bg-stone-50 p-4"
                    >
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <h3 className="font-heading text-base font-black text-[#1C1917]">
                              {item.fullName}
                            </h3>
                            <p className="text-xs text-stone-600">
                              {item.city}, {item.state} • {item.profession || 'Citizen'}
                            </p>
                          </div>
                          <span className="rounded-full bg-[#E86B12] px-2.5 py-0.5 text-[10px] font-bold text-white">
                            {item.interestType}
                          </span>
                        </div>
                        <p className="mt-2 text-xs font-semibold text-[#096817]">
                          {item.mobile} • {item.email}
                        </p>
                        {item.message && (
                          <p className="mt-2 rounded-xl bg-white p-2.5 text-xs text-stone-700">
                            {item.message}
                          </p>
                        )}
                      </div>
                      <div className="mt-3 flex items-center justify-between border-t border-stone-200 pt-2.5 text-[11px] text-stone-500">
                        <span>{new Date(item.createdAt).toLocaleString()}</span>
                        <button
                          type="button"
                          onClick={() => handleDeleteJoin(item._id)}
                          className="inline-flex items-center gap-1 rounded-lg px-2 py-1 font-bold text-red-600 hover:bg-red-50"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          <span>{isHi ? 'हटाएँ' : 'Delete'}</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* 3. CONTACT MESSAGES */}
          {activeTab === 'contacts' && (
            <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-xs">
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <h2 className="font-heading text-xl font-black text-[#1C1917]">
                  {isHi ? 'संपर्क संदेश (Contact Messages)' : 'Contact Messages'}
                </h2>
                <div className="relative w-full sm:w-72">
                  <Search className="absolute left-3 top-2.5 h-4 w-4 text-stone-400" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={isHi ? 'नाम, विषय या ईमेल खोजें...' : 'Search name, subject...'}
                    className="w-full rounded-xl border border-stone-200 bg-stone-50 py-2 pl-9 pr-3 text-xs focus:border-[#E86B12] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              {filteredContacts.length === 0 ? (
                <p className="py-8 text-center text-sm text-stone-500">
                  {isHi ? 'कोई संपर्क संदेश उपलब्ध नहीं है।' : 'No contact messages found.'}
                </p>
              ) : (
                <div className="grid gap-4 md:grid-cols-2">
                  {filteredContacts.map((item) => (
                    <div
                      key={item._id}
                      className="flex flex-col justify-between rounded-2xl border border-stone-200 bg-stone-50 p-4"
                    >
                      <div>
                        <h3 className="font-heading text-base font-black text-[#1C1917]">
                          {item.subject}
                        </h3>
                        <p className="mt-0.5 text-xs font-semibold text-[#096817]">
                          {item.name} • {item.email} {item.phone ? `• ${item.phone}` : ''}
                        </p>
                        <p className="mt-2 rounded-xl bg-white p-3 text-xs leading-relaxed text-stone-700">
                          {item.message}
                        </p>
                      </div>
                      <div className="mt-3 flex items-center justify-between border-t border-stone-200 pt-2.5 text-[11px] text-stone-500">
                        <span>{new Date(item.createdAt).toLocaleString()}</span>
                        <button
                          type="button"
                          onClick={() => handleDeleteContact(item._id)}
                          className="inline-flex items-center gap-1 rounded-lg px-2 py-1 font-bold text-red-600 hover:bg-red-50"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          <span>{isHi ? 'हटाएँ' : 'Delete'}</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* 3B. AI CHAT LOGS */}
          {activeTab === 'chats' && (
            <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-xs">
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <h2 className="font-heading text-xl font-black text-[#1C1917]">
                  AI Chatbot User Questions
                </h2>
                <div className="relative w-full sm:w-72">
                  <Search className="absolute left-3 top-2.5 h-4 w-4 text-stone-400" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search user questions..."
                    className="w-full rounded-xl border border-stone-200 bg-stone-50 py-2 pl-9 pr-3 text-xs focus:border-[#E86B12] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              {chatSessions.length === 0 ? (
                <p className="py-8 text-center text-sm text-stone-500">No chat logs found.</p>
              ) : (
                <div className="grid gap-4 md:grid-cols-2">
                  {chatSessions.map((sess) => (
                    <div
                      key={sess.sessionId}
                      className="flex flex-col justify-between rounded-2xl border border-stone-200 bg-stone-50 p-4"
                    >
                      <div>
                        <div className="mb-3 flex items-center justify-between gap-2 border-b border-stone-200 pb-2 text-[11px]">
                          <div className="flex items-center gap-2">
                            <span className="rounded-full bg-[#E86B12] px-2.5 py-0.5 font-bold uppercase text-white">
                              {sess.lang}
                            </span>
                            <span className="font-bold text-[#1C1917]">
                              {sess.messages.length} {sess.messages.length === 1 ? 'Question' : 'Questions'}
                            </span>
                          </div>
                          <span className="font-semibold text-stone-500">
                            Page: {sess.pagePath}
                          </span>
                        </div>

                        <div className="max-h-64 space-y-2.5 overflow-y-auto pr-1">
                          {sess.messages.map((msg) => (
                            <div
                              key={msg._id}
                              className="space-y-1.5 rounded-xl border border-stone-200/80 bg-white p-3"
                            >
                              <p className="text-xs font-bold text-[#1C1917]">
                                <span className="mr-1.5 text-[#E86B12]">User:</span>
                                {msg.userMessage}
                              </p>
                              <p className="text-xs leading-relaxed text-stone-600">
                                <span className="mr-1.5 font-bold text-[#096817]">AI:</span>
                                {msg.botReply}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="mt-3 flex items-center justify-between border-t border-stone-200 pt-2.5 text-[11px] text-stone-500">
                        <span>{new Date(sess.latestAt).toLocaleString()}</span>
                        <button
                          type="button"
                          onClick={() =>
                            handleDeleteChatSession(sess.messages.map((m) => m._id))
                          }
                          className="inline-flex items-center gap-1 rounded-lg px-2 py-1 font-bold text-red-600 hover:bg-red-50"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          <span>Delete</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* 4. HOME & LATEST NEWS */}
          {activeTab === 'home' && (
            <div className="grid gap-6 lg:grid-cols-12">
              <form
                onSubmit={handleSaveHero}
                className="space-y-4 rounded-3xl border border-stone-200 bg-white p-6 shadow-xs lg:col-span-5"
              >
                <h2 className="font-heading text-lg font-black text-[#1C1917]">
                  {isHi ? 'होम पेज हीरो टेक्स्ट बदलें' : 'Edit Home Hero Text'}
                </h2>
                <div>
                  <label className="block text-xs font-bold text-stone-700">Hero Badge (Hindi)</label>
                  <input
                    type="text"
                    value={heroForm.badgeHi}
                    onChange={(e) => setHeroForm({ ...heroForm, badgeHi: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-stone-200 bg-stone-50 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-stone-700">Hero Heading (Hindi)</label>
                  <input
                    type="text"
                    value={heroForm.titleHi}
                    onChange={(e) => setHeroForm({ ...heroForm, titleHi: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-stone-200 bg-stone-50 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-stone-700">Hero Subtitle (Hindi)</label>
                  <textarea
                    rows={2}
                    value={heroForm.subtitleHi}
                    onChange={(e) => setHeroForm({ ...heroForm, subtitleHi: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-stone-200 bg-stone-50 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-stone-700">Hero Heading (English)</label>
                  <input
                    type="text"
                    value={heroForm.titleEn}
                    onChange={(e) => setHeroForm({ ...heroForm, titleEn: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-stone-200 bg-stone-50 px-3 py-2 text-sm"
                  />
                </div>
                <button
                  type="submit"
                  className="rounded-xl bg-[#E86B12] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#096817]"
                >
                  {isHi ? 'हीरो सेव करें' : 'Save Hero'}
                </button>
              </form>

              <div className="space-y-6 lg:col-span-7">
                <form
                  onSubmit={handleAddNews}
                  className="space-y-3 rounded-3xl border border-stone-200 bg-white p-6 shadow-xs"
                >
                  <h2 className="font-heading text-lg font-black text-[#1C1917]">
                    {isHi ? 'नया समाचार जोड़ें (Latest News)' : 'Add Latest News'}
                  </h2>
                  <div>
                    <label className="block text-xs font-bold text-stone-700">
                      News Headline*
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Enter news headline..."
                      value={newsForm.titleHi}
                      onChange={(e) => setNewsForm({ ...newsForm, titleHi: e.target.value })}
                      className="mt-1 w-full rounded-xl border border-stone-200 bg-stone-50 px-3.5 py-2.5 text-sm text-[#1C1917] focus:border-[#E86B12] focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-stone-700">
                      Short Summary
                    </label>
                    <textarea
                      rows={2}
                      placeholder="Write a short 1-2 line summary..."
                      value={newsForm.subHi}
                      onChange={(e) => setNewsForm({ ...newsForm, subHi: e.target.value })}
                      className="mt-1 w-full rounded-xl border border-stone-200 bg-stone-50 px-3.5 py-2.5 text-sm text-[#1C1917] focus:border-[#E86B12] focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                    <div className="flex items-center gap-3">
                      <img
                        src={newsForm.src}
                        alt="News preview"
                        className="h-11 w-16 rounded-xl border border-stone-200 object-cover"
                      />
                      <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-stone-300 bg-stone-50 px-3.5 py-2 text-xs font-bold text-[#1C1917] hover:border-[#E86B12]">
                        <Camera className="h-4 w-4" />
                        <span>Upload Photo</span>
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) =>
                            handleImageFilePick(e, (dataUrl) =>
                              setNewsForm((prev) => ({ ...prev, src: dataUrl }))
                            )
                          }
                        />
                      </label>
                    </div>
                    <button
                      type="submit"
                      className="inline-flex items-center gap-1.5 rounded-xl bg-[#E86B12] px-5 py-2.5 text-xs font-bold text-white shadow-sm hover:bg-[#096817]"
                    >
                      <Plus className="h-4 w-4" />
                      <span>Add News</span>
                    </button>
                  </div>
                </form>

                <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-xs">
                  <h3 className="font-heading text-base font-black text-[#1C1917]">
                    {isHi ? 'वर्तमान समाचार सूची' : 'Current News List'}
                  </h3>
                  <div className="mt-3 space-y-3">
                    {content.latestNews.map((item) => (
                      <div
                        key={item.id}
                        className="flex items-center justify-between gap-3 rounded-2xl border border-stone-200 bg-stone-50 p-3"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <img
                            src={item.src}
                            alt={item.titleHi}
                            className="h-12 w-16 shrink-0 rounded-xl object-cover"
                          />
                          <div className="min-w-0">
                            <p className="truncate text-xs font-bold text-[#1C1917]">
                              {item.titleHi}
                            </p>
                            <p className="truncate text-[11px] text-stone-500">{item.tagHi}</p>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            deleteNewsItem(item.id);
                            showToast(isHi ? 'समाचार हटाया गया।' : 'News removed.');
                          }}
                          className="shrink-0 rounded-lg p-2 text-red-600 hover:bg-red-50"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* 5. PAGE IMAGES MANAGER */}
          {activeTab === 'images' && (
            <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-xs">
              <div className="mb-6">
                <h2 className="font-heading text-xl font-black text-[#1C1917]">
                  {isHi ? 'वेबसाइट की सभी मुख्य इमेज बदलें (Page Image Manager)' : 'Manage Website Page Images'}
                </h2>
                <p className="mt-1 text-xs text-stone-600">
                  {isHi
                    ? 'किसी भी पेज की बैनर या मुख्य इमेज का URL बदलें या सीधे अपने कंप्यूटर से नई फ़ोटो अपलोड करें।'
                    : 'Paste an image URL/path or upload a new photo directly for any page section.'}
                </p>
              </div>

              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {[
                  { key: 'homeIntroMain', label: isHi ? 'होम पेज — संगठन परिचय बैनर' : 'Home — Intro Banner' },
                  { key: 'homeModiLao', label: isHi ? 'होम पेज — मोदी लाओ देश बचाओ' : 'Home — Modi Lao Desh Bachao' },
                  { key: 'homeAmitShah', label: isHi ? 'होम पेज — श्री अमित शाह जी' : 'Home — First Honouree' },
                  { key: 'aboutHero', label: isHi ? 'हमारे बारे में — हीरो बैनर' : 'About — Hero Banner' },
                  { key: 'aboutIntro', label: isHi ? 'हमारे बारे में — परिचय इमेज' : 'About — Intro Image' },
                  { key: 'aboutVision', label: isHi ? 'हमारे बारे में — विजन इमेज' : 'About — Vision Image' },
                  { key: 'campaignsHero', label: isHi ? 'अभियान एवं गतिविधियाँ — हीरो' : 'Campaigns — Hero Banner' },
                  { key: 'modiAnshHero', label: isHi ? 'मोदी अंश — हीरो बैनर' : 'Modi Ansh — Hero Banner' },
                  { key: 'securityHero', label: isHi ? 'राष्ट्रीय सुरक्षा — हीरो बैनर' : 'National Security — Hero' },
                  { key: 'mediaHero', label: isHi ? 'मीडिया गैलरी — हीरो बैनर' : 'Media Gallery — Hero' },
                  { key: 'contactHero', label: isHi ? 'संपर्क करें — हीरो बैनर' : 'Contact — Hero Banner' },
                ].map((slot) => (
                  <div
                    key={slot.key}
                    className="flex flex-col justify-between overflow-hidden rounded-2xl border border-stone-200 bg-stone-50 p-4"
                  >
                    <div>
                      <p className="text-xs font-black text-[#1C1917]">{slot.label}</p>
                      <div className="mt-2.5 aspect-[16/10] w-full overflow-hidden rounded-xl border border-stone-200 bg-white">
                        <img
                          src={content.pageImages[slot.key]}
                          alt={slot.label}
                          className="h-full w-full object-cover"
                        />
                      </div>
                    </div>
                    <label className="mt-3 inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-[#1C1917] px-3 py-2 text-xs font-bold text-white transition-colors hover:bg-[#E86B12]">
                      <Camera className="h-3.5 w-3.5" />
                      <span>{isHi ? 'डिवाइस से फ़ोटो चुनें' : 'Upload Image'}</span>
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) =>
                          handleImageFilePick(e, (dataUrl) => {
                            updatePageImage(slot.key, dataUrl);
                            showToast(isHi ? 'इमेज अपडेट हो गई!' : 'Image updated!');
                          })
                        }
                      />
                    </label>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 6. MEDIA GALLERY */}
          {activeTab === 'gallery' && (
            <div className="space-y-6">
              <form
                onSubmit={handleAddPhoto}
                className="rounded-3xl border border-stone-200 bg-white p-6 shadow-xs"
              >
                <h2 className="font-heading text-lg font-black text-[#1C1917]">
                  {isHi ? 'मीडिया गैलरी में नई फ़ोटो जोड़ें' : 'Add Photo to Media Gallery'}
                </h2>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  <input
                    type="text"
                    required
                    placeholder="Photo Title*"
                    value={photoForm.titleHi}
                    onChange={(e) => setPhotoForm({ ...photoForm, titleHi: e.target.value })}
                    className="rounded-xl border border-stone-200 bg-stone-50 px-3.5 py-2.5 text-xs font-medium text-[#1C1917] focus:border-[#E86B12] focus:bg-white focus:outline-none"
                  />
                  <select
                    value={photoForm.category}
                    onChange={(e) => setPhotoForm({ ...photoForm, category: e.target.value })}
                    className="rounded-xl border border-stone-200 bg-stone-50 px-3.5 py-2.5 text-xs font-medium text-[#1C1917] focus:border-[#E86B12] focus:bg-white focus:outline-none"
                  >
                    <option value="Campaigns">Campaigns</option>
                    <option value="Events">Events & Dialogue</option>
                    <option value="Security">National Security</option>
                    <option value="Service">Social Service</option>
                  </select>
                </div>
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <img
                      src={photoForm.imageUrl}
                      alt="Gallery preview"
                      className="h-11 w-16 rounded-xl border border-stone-200 object-cover"
                    />
                    <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-stone-300 bg-stone-50 px-4 py-2 text-xs font-bold text-[#1C1917] hover:border-[#E86B12]">
                      <Camera className="h-4 w-4" />
                      <span>Upload from Device</span>
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) =>
                          handleImageFilePick(e, (dataUrl) =>
                            setPhotoForm((prev) => ({ ...prev, imageUrl: dataUrl }))
                          )
                        }
                      />
                    </label>
                  </div>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#096817] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#E86B12]"
                  >
                    <Plus className="h-4 w-4" />
                    <span>Add Photo</span>
                  </button>
                </div>
              </form>

              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {content.galleryPhotos.map((photo) => (
                  <div
                    key={photo.id}
                    className="overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-xs"
                  >
                    <img
                      src={photo.imageUrl}
                      alt={photo.titleHi}
                      className="aspect-[16/10] w-full object-cover"
                    />
                    <div className="flex items-center justify-between gap-2 p-3">
                      <div className="min-w-0">
                        <p className="truncate text-xs font-bold text-[#1C1917]">{photo.titleHi}</p>
                        <p className="text-[10px] font-semibold text-[#096817]">{photo.categoryLabelHi}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          deleteGalleryPhoto(photo.id);
                          showToast(isHi ? 'फ़ोटो हटाई गई।' : 'Photo deleted.');
                        }}
                        className="rounded-lg p-1.5 text-red-600 hover:bg-red-50"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 6. SITE SETTINGS */}
          {activeTab === 'settings' && (
            <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-xs sm:p-8">
              <h2 className="font-heading text-xl font-black text-[#1C1917]">
                {isHi ? 'वेबसाइट सेटिंग्स (Site Settings)' : 'Site Settings'}
              </h2>
              <form onSubmit={handleSaveSettings} className="mt-5 grid max-w-2xl gap-4">
                <div>
                  <label className="block text-xs font-bold text-stone-700">
                    {isHi ? 'संपर्क ईमेल (Contact Email)' : 'Contact Email'}
                  </label>
                  <input
                    type="email"
                    value={settingsForm.contactEmail}
                    onChange={(e) =>
                      setSettingsForm({ ...settingsForm, contactEmail: e.target.value })
                    }
                    className="mt-1 w-full rounded-xl border border-stone-200 bg-stone-50 px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-stone-700">
                    {isHi ? 'संपर्क फ़ोन (Contact Phone)' : 'Contact Phone'}
                  </label>
                  <input
                    type="text"
                    value={settingsForm.contactPhone}
                    onChange={(e) =>
                      setSettingsForm({ ...settingsForm, contactPhone: e.target.value })
                    }
                    className="mt-1 w-full rounded-xl border border-stone-200 bg-stone-50 px-3.5 py-2.5 text-sm"
                  />
                </div>
                <label className="flex items-center gap-2.5 text-sm font-semibold text-[#1C1917]">
                  <input
                    type="checkbox"
                    checked={settingsForm.showFloatingJoin}
                    onChange={(e) =>
                      setSettingsForm({ ...settingsForm, showFloatingJoin: e.target.checked })
                    }
                    className="h-4 w-4 accent-[#E86B12]"
                  />
                  <span>
                    {isHi
                      ? 'स्क्रीन पर नीचे दाईं ओर “अभियान से जुड़ें” बटन दिखाएँ'
                      : 'Show floating “Join Now” button'}
                  </span>
                </label>

                <div className="flex flex-wrap gap-3 pt-2">
                  <button
                    type="submit"
                    className="rounded-xl bg-[#E86B12] px-6 py-2.5 text-xs font-bold text-white hover:bg-[#096817] sm:text-sm"
                  >
                    {isHi ? 'सेटिंग्स सेव करें' : 'Save Settings'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      resetToDefaults();
                      showToast(isHi ? 'डिफ़ॉल्ट डेटा बहाल किया गया।' : 'Reset to defaults.');
                    }}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-stone-300 bg-stone-50 px-4 py-2.5 text-xs font-bold text-stone-700 hover:border-red-400 hover:text-red-600"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>{isHi ? 'डिफ़ॉल्ट रीसेट करें' : 'Reset to Defaults'}</span>
                  </button>
                </div>
              </form>

              <div className="mt-8 border-t border-slate-200 pt-6">
                <h3 className="font-heading text-base font-black text-slate-900">
                  {isHi ? 'एडमिन सत्र (Admin Session)' : 'Admin Session'}
                </h3>
                <p className="mt-1 text-xs text-slate-500">
                  {isHi
                    ? 'सुरक्षित रूप से एडमिन डैशबोर्ड से बाहर निकलने के लिए लॉगआउट करें।'
                    : 'Sign out securely from the admin dashboard.'}
                </p>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="mt-4 inline-flex items-center gap-2 rounded-xl bg-rose-600 px-5 py-2.5 text-xs font-bold text-white shadow-sm transition-colors hover:bg-rose-700 sm:text-sm"
                >
                  <LogOut className="h-4 w-4" />
                  <span>{isHi ? 'लॉगआउट करें' : 'Logout'}</span>
                </button>
              </div>
            </div>
          )}
          </div>
        </main>
      </div>
    </div>
  );
}
