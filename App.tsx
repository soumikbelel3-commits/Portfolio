import React, { useState, useEffect, useRef } from 'react';
import { 
  Github, 
  Linkedin, 
  Mail, 
  ExternalLink, 
  Download, 
  Code2, 
  BarChart3, 
  Brain, 
  Menu, 
  X,
  ChevronRight,
  GraduationCap,
  Award,
  BookOpen,
  Terminal,
  Copy,
  Check,
  MessageSquare,
  Puzzle,
  Lightbulb,
  Sigma,
  Sparkles,
  Send,
  Loader2,
  Bot,
  MapPin,
  Database,
  Filter,
  LineChart,
  PieChart,
  FileText,
  Users,
  Play,
  Pause
} from 'lucide-react';

/**
 * ==================================================================================
 * USER CONFIGURATION AREA
 * ==================================================================================
 */

const PERSONAL_INFO = {
  name: "Soumik Belel", 
  roles: ["Data Analyst", "Data Scientist", "ML Engineer"], 
  tagline: "Transforming complex data into clear, actionable business insights.",
  email: "soumikbelel3@gmail.com", 
  linkedin: "https://www.linkedin.com/in/soumik-belel", 
  github: "https://github.com/soumikbelel3-commits",
  location: "Kolkata, India",
  resumeLink: "https://docs.google.com/document/d/e/2PACX-1vRArfko7CkSS5F5QYC1KKsVnUA2iJ24TwsQRnedqA30WITgWvalvHSL8j-qMfoD3gBBbL8z6vBxtb5-/pub", 
  
  // Updated to an optimized Google Drive direct image URL
  // CRITICAL: Ensure the file permission in Drive is set to "Anyone with the link"
  photo: "https://lh3.googleusercontent.com/d/1FwSlgJnekv47htJ9Iom6pIbSiqVWFQkF"
};

const ABOUT_ME = {
  text: "I am a Mathematics graduate (B.Sc.) based in Kolkata with 1 year of practical experience in data analysis. I specialize in using statistical methods and data visualization tools to uncover trends and solve business problems. With a strong foundation in Python, SQL, and R, along with specialized training from Google and DeepLearning.AI, I focus on data-driven decision making rather than web development. I am eager to apply my analytical skills to real-world challenges."
};

const SKILLS = [
  { 
    category: "Data Analysis", 
    items: [
      { name: "Python", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" },
      { name: "R", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/r/r-original.svg" },
      { name: "SQL", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg" }, 
      { name: "Excel", logo: "https://img.icons8.com/color/144/microsoft-excel-2019--v1.png" },
      { name: "Pandas", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pandas/pandas-original.svg" },
      { name: "NumPy", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/numpy/numpy-original.svg" },
      { name: "SciPy", logo: "https://upload.wikimedia.org/wikipedia/commons/b/b2/SCIPY_2.svg" },
      { name: "Statsmodels", logo: "icon-statistics" }
    ]
  },
  { 
    category: "Visualization", 
    items: [
      { name: "Power BI", logo: "https://upload.wikimedia.org/wikipedia/commons/c/cf/New_Power_BI_Logo.svg" },
      { name: "Tableau", logo: "https://upload.wikimedia.org/wikipedia/commons/4/4b/Tableau_Logo.png" },
      { name: "Matplotlib", logo: "https://upload.wikimedia.org/wikipedia/commons/8/84/Matplotlib_icon.svg" },
      { name: "Seaborn", logo: "https://seaborn.pydata.org/_images/logo-mark-lightbg.svg" },
      { name: "Plotly", logo: "https://images.plot.ly/logo/new-branding/plotly-logomark.png" }
    ]
  },
  { 
    category: "Machine Learning", 
    items: [
      { name: "Scikit-Learn", logo: "https://upload.wikimedia.org/wikipedia/commons/0/05/Scikit_learn_logo_small.svg" },
      { name: "PyTorch", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pytorch/pytorch-original.svg" },
      { name: "Statistics", logo: "icon-statistics" },
      { name: "Predictive Modeling", logo: "icon-lightbulb" }
    ]
  },
  { 
    category: "Tools", 
    items: [
      { name: "Git", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg" },
      { name: "Jupyter", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jupyter/jupyter-original-wordmark.svg" },
      { name: "VS Code", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg" },
      { name: "Google Colab", logo: "https://img.icons8.com/color/144/google-colab.png" }
    ]
  },
  { 
    category: "Soft Skills", 
    items: [
      { name: "Problem Solving", logo: "icon-puzzle" }, 
      { name: "Communication", logo: "icon-message" },
      { name: "Critical Thinking", logo: "icon-lightbulb" }
    ]
  }
];

const PROJECTS = [
  {
    title: "Global Supply Chain Risk 2026",
    description: "Comprehensive analysis of global supply chain vulnerabilities and risk factors projected for 2026.",
    problem: "Need to proactively identify and mitigate potential global supply chain disruptions.",
    solution: "Developed a predictive risk model highlighting critical failure points, enabling proactive mitigation strategies.",
    tools: ["Python", "Pandas", "Scikit-Learn"],
    links: { demo: "#", code: "https://github.com/soumikbelel3-commits/Global_supply_chain_risk_2026-" }
  },
  {
    title: "Online vs Store Shopping Trends",
    description: "Comparative analysis of consumer purchasing behavior across digital and physical retail channels.",
    problem: "Retailers struggled to optimize inventory allocation between online warehouses and physical storefronts.",
    solution: "Analyzed transactional data to reveal shift towards omnichannel purchasing, optimizing inventory spread.",
    tools: ["SQL", "Tableau", "Excel"],
    links: { demo: "#", code: "https://github.com/soumikbelel3-commits/Online-vs-Store-shopping-" }
  },
  {
    title: "Sales Data Analysis Dashboard",
    description: "Designed an interactive dashboard to track regional sales performance and customer trends.",
    problem: "Client needed visibility into declining sales in specific regions.",
    solution: "Cleaned 50k+ rows of data and built a Power BI dashboard identifying a 15% untapped market opportunity.",
    tools: ["Power BI", "Excel", "SQL"],
    links: { demo: "#", code: "https://github.com/soumikbelel3-commits/Superstore-sale-dashboard" }
  },
  {
    title: "Financial Stock Market Analysis",
    description: "Analyzed historical stock data to visualize trends and calculate volatility metrics.",
    problem: "Need for a tool to compare risk-adjusted returns across tech stocks.",
    solution: "Built a Python pipeline using Pandas/Matplotlib to visualize moving averages and volatility.",
    tools: ["Python", "Pandas", "Matplotlib"],
    links: { demo: "#", code: "https://github.com/soumikbelel3-commits/-trader-behavior-and-performance" }
  },
  {
    title: "Customer Churn Prediction",
    description: "A machine learning model to identify customers likely to cancel their subscription.",
    problem: "High customer attrition rate affecting monthly recurring revenue.",
    solution: "Implemented a Logistic Regression model with 85% accuracy to flag at-risk users.",
    tools: ["Scikit-Learn", "Python", "Seaborn"],
    links: { demo: "#", code: "https://github.com/soumikbelel3-commits/Customer-Engagement-Product-Utilization-Analytics-for-Retention-Strategy" }
  },
  {
    title: "SQL Business Insights",
    description: "Complex query optimization and database management for a retail scenario.",
    problem: "Slow reporting times due to unoptimized legacy queries.",
    solution: "Rewrote SQL queries using CTEs and indexing, reducing report generation time by 40%.",
    tools: ["PostgreSQL", "SQL"],
    links: { demo: "#", code: "#" }
  },
  {
    title: "Real Estate Price Prediction",
    description: "Regression analysis to predict housing prices based on location and amenities.",
    problem: "Difficulty in estimating fair market value for new listings.",
    solution: "Developed a Random Forest model trained on 10k+ listings with low Mean Absolute Error.",
    tools: ["Machine Learning", "Python", "Jupyter"],
    links: { demo: "#", code: "#" }
  }
];

const CERTIFICATES = [
  { name: "Google Data Analytics Professional", issuer: "Google" },
  { name: "Google Advanced Data Analytics", issuer: "Google" },
  { name: "Machine Learning Specialization", issuer: "DeepLearning.AI" },
  { name: "Mathematics for Machine Learning", issuer: "Imperial College London" }
];

const COURSES = [
  { name: "Python for Everybody", issuer: "University of Michigan" },
  { name: "PostgreSQL for Everybody", issuer: "University of Michigan" },
  { name: "CS50: Introduction to Computer Science", issuer: "Harvard University" }
];

const EXPERIENCE = [
  {
    role: "Junior Data Analyst",
    company: "Freelance / Practical Projects",
    period: "1 Year Experience",
    points: [
      "Completed 10+ end-to-end data projects focusing on cleaning, visualization, and prediction.",
      "Conducted freelance data cleaning for local businesses using Excel and SQL.",
      "Participated in Kaggle competitions, achieving top 30% ranking in housing price prediction.",
      "Continuously documenting learning journey via GitHub and technical blogs."
    ]
  },
  {
    role: "B.Sc. Mathematics",
    company: "Serampore College (University of Calcutta)",
    period: "2019 - 2022",
    points: [
      "Specialized in Statistics, Linear Algebra, and Calculus.",
      "Led the university Math Club and organized 3 inter-college problem-solving hackathons.",
      "Developed a strong foundation in algorithmic thinking and logic."
    ]
  }
];

/**
 * ==================================================================================
 * INTERACTIVE WORKFLOW VIDEO COMPONENT (MARKETING PITCH)
 * ==================================================================================
 */
const WORKFLOW_STEPS = [
  { title: "Data Collection", desc: "Gather data from databases, APIs, Excel files, and business systems.", icon: Database },
  { title: "Data Cleaning", desc: "Remove errors, handle missing values, and prepare data for analysis.", icon: Filter },
  { title: "Data Analysis", desc: "Analyze data to identify patterns, trends, and relationships.", icon: LineChart },
  { title: "Data Visualization", desc: "Create charts, dashboards, and reports using tools like Power BI or Tableau.", icon: PieChart },
  { title: "Business Insights", desc: "Translate data findings into actionable insights for decision-making.", icon: Lightbulb },
  { title: "Reporting", desc: "Prepare reports and present results to stakeholders.", icon: FileText },
  { title: "Collaboration", desc: "Work with teams like marketing, finance, and management to solve business problems.", icon: Users },
];

const WorkflowVideo = () => {
  const [activeStep, setActiveStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPlaying) {
      interval = setInterval(() => {
        setActiveStep((prev) => (prev + 1) % WORKFLOW_STEPS.length);
      }, 4000); // Change step every 4 seconds
    }
    return () => clearInterval(interval);
  }, [isPlaying]);

  const CurrentIcon = WORKFLOW_STEPS[activeStep].icon;

  return (
    <div className="w-full max-w-5xl mx-auto my-16 bg-zinc-950/80 border border-white/10 rounded-2xl overflow-hidden shadow-[0_0_50px_rgba(16,185,129,0.05)] backdrop-blur-xl group">
      {/* Video Header / Controls */}
      <div className="bg-black px-6 py-4 flex justify-between items-center border-b border-white/5">
        <div className="flex items-center gap-3">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
            <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
          </div>
          <span className="text-zinc-500 text-sm font-mono ml-2 flex items-center gap-2">
            ~/projects/data-pipeline.sh <span className="w-2 h-4 bg-emerald-500/50 animate-pulse inline-block"></span>
          </span>
        </div>
        <button 
          onClick={() => setIsPlaying(!isPlaying)}
          className="text-emerald-400 hover:text-emerald-300 transition-colors bg-emerald-500/10 hover:bg-emerald-500/20 p-2.5 rounded-full backdrop-blur-md"
        >
          {isPlaying ? <Pause size={18} /> : <Play size={18} fill="currentColor" />}
        </button>
      </div>

      {/* Video Canvas - Upgraded Layout */}
      <div className="relative min-h-[350px] flex items-center p-8 md:p-12 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-emerald-900/10 via-zinc-950/80 to-black overflow-hidden">
        
        {/* Huge Editorial Background Number */}
        <div className="absolute right-4 md:right-10 bottom-[-5%] text-[10rem] md:text-[15rem] font-black text-white/5 leading-none select-none pointer-events-none transition-all duration-700">
          0{activeStep + 1}
        </div>

        <div className="relative z-10 w-full grid md:grid-cols-5 gap-8 md:gap-12 items-center">
          
          {/* Left: Dynamic Processing Icon (Col span 2) */}
          <div key={`icon-${activeStep}`} className="md:col-span-2 flex justify-center md:justify-end animate-in zoom-in fade-in duration-700">
            <div className="relative w-40 h-40 md:w-48 md:h-48 flex items-center justify-center">
              {/* Outer rotating dashed ring */}
              <div className="absolute inset-0 border-2 border-dashed border-emerald-500/30 rounded-full animate-[spin_10s_linear_infinite]"></div>
              {/* Inner rotating solid ring */}
              <div className="absolute inset-4 border border-emerald-400/10 rounded-full animate-[spin_15s_linear_infinite_reverse]"></div>
              {/* Pulsing core glow */}
              <div className="absolute inset-10 bg-emerald-500/20 rounded-full blur-xl animate-pulse"></div>
              
              {/* Floating Icon Card */}
              <div className="relative bg-zinc-900/90 backdrop-blur-md border border-white/10 p-6 md:p-8 rounded-2xl shadow-2xl transform transition-transform hover:scale-105 group-hover:border-emerald-500/30">
                <CurrentIcon size={48} className="text-emerald-400 drop-shadow-[0_0_15px_rgba(52,211,153,0.5)]" />
              </div>
            </div>
          </div>

          {/* Right: Content details (Col span 3) */}
          <div key={`text-${activeStep}`} className="md:col-span-3 text-center md:text-left animate-in slide-in-from-right-8 fade-in duration-700">
            <div className="inline-block px-3 py-1 bg-emerald-500/10 border border-emerald-500/20 rounded-full text-emerald-400 text-xs font-mono mb-4 tracking-wider uppercase">
              Phase 0{activeStep + 1} // {WORKFLOW_STEPS[activeStep].title}
            </div>
            <h3 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4 tracking-tight">
              {WORKFLOW_STEPS[activeStep].title}
            </h3>
            <p className="text-zinc-400 text-lg leading-relaxed max-w-lg mx-auto md:mx-0">
              {WORKFLOW_STEPS[activeStep].desc}
            </p>
          </div>

        </div>
      </div>

      {/* Progress Timeline - Upgraded with labels */}
      <div className="bg-black/90 px-6 py-5 border-t border-white/5">
        <div className="flex justify-between gap-2 md:gap-4">
          {WORKFLOW_STEPS.map((step, index) => (
            <div 
              key={index}
              onClick={() => {
                setActiveStep(index);
                setIsPlaying(false);
              }}
              className="flex-1 flex flex-col gap-2 group/btn cursor-pointer"
            >
              {/* Active Bar Track */}
              <div className="h-1.5 md:h-2 w-full bg-zinc-800 rounded-full overflow-hidden relative">
                {/* Fill Animation */}
                <div 
                  className={`absolute inset-y-0 left-0 bg-gradient-to-r from-emerald-600 to-emerald-400 transition-all duration-300 ease-linear ${
                    index < activeStep ? 'w-full' : index === activeStep ? (isPlaying ? 'w-full animate-progress-fill' : 'w-full') : 'w-0'
                  }`}
                  style={{
                    animationDuration: isPlaying && index === activeStep ? '4s' : '0s'
                  }}
                ></div>
              </div>
              
              {/* Step Label */}
              <span className={`hidden md:block text-[10px] font-semibold uppercase tracking-wider text-center transition-colors duration-300 ${
                index <= activeStep ? 'text-emerald-400' : 'text-zinc-600 group-hover/btn:text-zinc-400'
              }`}>
                Step {index + 1}
              </span>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes progress-fill {
          from { width: 0%; }
          to { width: 100%; }
        }
        .animate-progress-fill {
          animation-name: progress-fill;
          animation-timing-function: linear;
        }
      `}</style>
    </div>
  );
};


/**
 * ==================================================================================
 * GEMINI API INTEGRATION & CHAT COMPONENT
 * ==================================================================================
 */

const PortfolioChatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{role: 'user' | 'model', text: string}[]>([
    { role: 'model', text: `Hi! I'm Soumik's AI Assistant. Ask me anything about his projects, skills, or experience! ✨` }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen]);

  const getSystemPrompt = () => {
    return `
      You are an AI assistant for Soumik Belel's portfolio website. Your goal is to represent Soumik professionally and enthusiastically to recruiters.
      
      Here is Soumik's profile data:
      Name: ${PERSONAL_INFO.name}
      Roles: ${PERSONAL_INFO.roles.join(', ')}
      Tagline: ${PERSONAL_INFO.tagline}
      Location: ${PERSONAL_INFO.location}
      About: ${ABOUT_ME.text}
      
      Skills: ${JSON.stringify(SKILLS.map(s => s.items.map(i => i.name)).flat())}
      
      Projects:
      ${PROJECTS.map(p => `- ${p.title}: ${p.description}. Tech: ${p.tools.join(', ')}. Result: ${p.solution}`).join('\n')}
      
      Experience:
      ${EXPERIENCE.map(e => `- ${e.role} at ${e.company} (${e.period}). Key points: ${e.points.join(' ')}`).join('\n')}
      
      Certifications: ${CERTIFICATES.map(c => c.name).join(', ')}
      
      Instructions:
      1. Answer questions strictly based on this data.
      2. If asked about contact info, provide email: ${PERSONAL_INFO.email} or LinkedIn.
      3. Be concise (max 2-3 sentences unless asked for detail).
      4. Use a professional yet friendly tone.
      5. If asked about something not in the data, say "I don't have information on that specific topic, but I can tell you about his expertise in Data Analysis and Machine Learning."
    `;
  };

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setIsLoading(true);

    try {
      const apiKey = ""; // Runtime environment provides this
      const systemPrompt = getSystemPrompt();
      
      const historyForApi = messages.map(msg => ({
        role: msg.role === 'user' ? 'user' : 'model',
        parts: [{ text: msg.text }]
      }));

      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${apiKey}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [
              ...historyForApi,
              { role: "user", parts: [{ text: userMessage }] }
            ],
            systemInstruction: {
              parts: [{ text: systemPrompt }]
            }
          })
        }
      );

      if (!response.ok) throw new Error('API Error');

      const data = await response.json();
      const aiResponse = data.candidates?.[0]?.content?.parts?.[0]?.text || "I'm having trouble connecting right now. Please try again later.";

      setMessages(prev => [...prev, { role: 'model', text: aiResponse }]);
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { role: 'model', text: "Sorry, I'm having trouble reaching the server. Please try again later." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end pointer-events-auto">
      {isOpen && (
        <div className="mb-4 w-80 md:w-96 h-96 bg-zinc-950/95 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-in slide-in-from-bottom-5 fade-in duration-300">
          <div className="p-4 bg-black border-b border-white/10 flex justify-between items-center">
            <div className="flex items-center gap-2">
              <Bot className="text-emerald-400 w-5 h-5" />
              <span className="font-semibold text-white">Ask AI Assistant</span>
            </div>
            <button onClick={() => setIsOpen(false)} className="text-zinc-400 hover:text-white">
              <X size={18} />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-3 custom-scrollbar">
            {messages.map((msg, idx) => (
              <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] rounded-2xl px-4 py-2 text-sm ${
                  msg.role === 'user' 
                    ? 'bg-emerald-600 text-white rounded-tr-none' 
                    : 'bg-zinc-800 text-slate-200 rounded-tl-none border border-white/5'
                }`}>
                  {msg.text}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-zinc-800 rounded-2xl rounded-tl-none px-4 py-3 flex items-center gap-2">
                  <Loader2 className="w-4 h-4 animate-spin text-emerald-400" />
                  <span className="text-xs text-zinc-400">Thinking...</span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <div className="p-3 border-t border-white/10 bg-black">
            <div className="flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Ask about my skills..."
                className="flex-1 bg-zinc-900 border border-white/10 rounded-full px-4 py-2 text-sm text-white focus:outline-none focus:border-emerald-500/50 transition-colors"
              />
              <button 
                onClick={handleSend}
                disabled={isLoading || !input.trim()}
                className="p-2 bg-emerald-500 hover:bg-emerald-600 rounded-full text-black disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <Send size={18} />
              </button>
            </div>
          </div>
        </div>
      )}

      <button
        onClick={() => setIsOpen(!isOpen)}
        className="group relative flex items-center justify-center w-14 h-14 bg-emerald-500 hover:bg-emerald-400 rounded-full shadow-[0_0_20px_rgba(16,185,129,0.3)] transition-all duration-300 hover:scale-110"
      >
        {isOpen ? (
          <X className="text-black w-6 h-6" />
        ) : (
          <Sparkles className="text-black w-6 h-6 animate-pulse" />
        )}
        
        {!isOpen && (
          <span className="absolute right-16 bg-white text-black text-xs font-bold px-3 py-1.5 rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow-lg pointer-events-none">
            Chat with AI ✨
          </span>
        )}
      </button>
    </div>
  );
};

/**
 * ==================================================================================
 * POV NIGHT SKY BACKGROUND COMPONENT (IMMERSIVE)
 * ==================================================================================
 */
const PovNightSkyBackground = () => {
  const [stars, setStars] = useState([]);
  
  useEffect(() => {
    // 1. Generate Stars
    const newStars = Array.from({ length: 150 }).map((_, i) => ({
      id: `star-${i}`,
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`, // Stars now cover the full vertical space
      size: Math.random() * 2 + 0.5,
      duration: Math.random() * 3 + 2,
      delay: Math.random() * 5,
      color: Math.random() > 0.8 ? 'bg-blue-200' : Math.random() > 0.6 ? 'bg-red-100' : 'bg-white'
    }));

    // @ts-ignore
    setStars(newStars);
  }, []);

  return (
    <div className="fixed inset-0 w-full h-full pointer-events-none -z-10 overflow-hidden bg-[#020308]">
      
      {/* --- DEEP SPACE & NEBULAS --- */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#02020a] via-[#050514] to-[#0a0f12]"></div>
      
      {/* Deep Purple/Pink Nebula */}
      <div className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] rounded-full bg-purple-900/10 blur-[120px]"></div>
      {/* Emerald/Teal Nebula */}
      <div className="absolute bottom-[20%] right-[-10%] w-[50%] h-[50%] rounded-full bg-emerald-900/10 blur-[100px]"></div>

      {/* --- CELESTIAL BODIES --- */}
      
      {/* Planet Ring (Back Half - Renders behind planet) */}
      <div className="absolute top-[20%] right-[-5%] w-[450px] h-[120px] md:w-[700px] md:h-[180px] rounded-[100%] transform -rotate-[20deg] opacity-90"
           style={{
             background: 'radial-gradient(ellipse, transparent 50%, rgba(165, 180, 252, 0.4) 55%, rgba(99, 102, 241, 0.2) 60%, rgba(199, 210, 254, 0.1) 65%, transparent 70%)',
             clipPath: 'polygon(0% 0%, 100% 0%, 100% 50%, 0% 50%)' // Only shows top half
           }}>
      </div>

      {/* Realistic Gas Giant Planet */}
      <div className="absolute top-[8%] right-[8%] w-64 h-64 md:w-[400px] md:h-[400px] rounded-full overflow-hidden shadow-[inset_-40px_-40px_80px_rgba(0,0,0,0.95),0_0_80px_rgba(55,48,163,0.3)]">
        {/* Base Planet Color & Light */}
        <div className="absolute inset-0 bg-gradient-to-tr from-indigo-950 via-indigo-800 to-blue-300"></div>
        {/* Swirling Gas Bands */}
        <div className="absolute inset-0 opacity-40 mix-blend-overlay" style={{ backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 8%, #000 8%, #000 12%, transparent 12%, transparent 22%, #fff 22%, #fff 25%, transparent 25%)', transform: 'rotate(-15deg) scale(1.2)' }}></div>
        <div className="absolute inset-0 opacity-30 mix-blend-soft-light" style={{ backgroundImage: 'repeating-linear-gradient(0deg, #312e81, #312e81 10%, #1e1b4b 10%, #1e1b4b 15%, #4338ca 15%, #4338ca 30%)', transform: 'rotate(-15deg) scale(1.2)' }}></div>
        {/* Dark side / Atmospheric Terminator Shadow */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_25%,transparent_30%,#000_85%)]"></div>
      </div>

      {/* Planet Ring (Front Half - Renders in front of planet) */}
      <div className="absolute top-[20%] right-[-5%] w-[450px] h-[120px] md:w-[700px] md:h-[180px] rounded-[100%] transform -rotate-[20deg] opacity-90"
           style={{
             background: 'radial-gradient(ellipse, transparent 50%, rgba(165, 180, 252, 0.4) 55%, rgba(99, 102, 241, 0.2) 60%, rgba(199, 210, 254, 0.1) 65%, transparent 70%)',
             clipPath: 'polygon(0% 50%, 100% 50%, 100% 100%, 0% 100%)' // Only shows bottom half
           }}>
      </div>
      
      {/* Distant Red Planet (Realistic) */}
      <div className="absolute top-[35%] left-[15%] w-16 h-16 md:w-24 md:h-24 rounded-full overflow-hidden bg-red-900 shadow-[0_0_30px_rgba(220,38,38,0.2),inset_-10px_-10px_20px_rgba(0,0,0,0.95)]">
        {/* Mars/Red tint integration */}
        <div className="absolute inset-0 bg-orange-700/30 mix-blend-color"></div>
        <div className="absolute inset-0 bg-gradient-to-br from-red-500/20 to-transparent"></div>
        
        {/* Craters with shadows and rim highlights */}
        <div className="absolute top-[20%] left-[30%] w-[25%] h-[25%] rounded-full bg-red-950 shadow-[inset_2px_2px_5px_rgba(0,0,0,0.8),1px_1px_2px_rgba(255,150,150,0.2)]"></div>
        <div className="absolute top-[55%] left-[20%] w-[15%] h-[15%] rounded-full bg-red-950 shadow-[inset_1px_1px_3px_rgba(0,0,0,0.8),1px_1px_2px_rgba(255,150,150,0.2)]"></div>
        <div className="absolute top-[40%] left-[60%] w-[35%] h-[35%] rounded-full bg-red-950 shadow-[inset_3px_3px_6px_rgba(0,0,0,0.8),1px_1px_2px_rgba(255,150,150,0.2)]"></div>
        <div className="absolute top-[75%] left-[55%] w-[12%] h-[12%] rounded-full bg-red-950 shadow-[inset_1px_1px_3px_rgba(0,0,0,0.8),0.5px_0.5px_1px_rgba(255,150,150,0.2)]"></div>
        
        {/* Terminator line (Harsh shadow because moons have no atmosphere) */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_25%,transparent_35%,#000_80%)]"></div>
      </div>

      {/* --- STARS --- */}
      {stars.map((star: any) => (
        <div
          key={star.id}
          className={`absolute rounded-full ${star.color} animate-pulse`}
          style={{
            left: star.left,
            top: star.top,
            width: `${star.size}px`,
            height: `${star.size}px`,
            opacity: Math.random() * 0.6 + 0.2,
            animationDuration: `${star.duration}s`,
            animationDelay: `${star.delay}s`
          }}
        />
      ))}

      {/* --- COMETS --- */}
      <div className="absolute top-[10%] left-[30%] h-[1px] w-[150px] bg-gradient-to-r from-transparent via-white to-transparent opacity-0 animate-comet-fast drop-shadow-[0_0_8px_rgba(255,255,255,0.8)] transform -rotate-45"></div>
      <div className="absolute top-[40%] right-[10%] h-[1px] w-[250px] bg-gradient-to-r from-transparent via-emerald-300 to-transparent opacity-0 animate-comet-slow drop-shadow-[0_0_8px_rgba(16,185,129,0.5)] transform -rotate-45"></div>

      <style>{`
        @keyframes comet-move-1 {
          0% { transform: translate(100px, -100px) rotate(-45deg); opacity: 0; }
          10% { opacity: 1; }
          20% { transform: translate(-800px, 800px) rotate(-45deg); opacity: 0; }
          100% { opacity: 0; }
        }
        .animate-comet-fast {
          animation: comet-move-1 8s ease-in-out infinite;
          animation-delay: 2s;
        }

        @keyframes comet-move-2 {
          0% { transform: translate(200px, -200px) rotate(-30deg); opacity: 0; }
          20% { opacity: 0.8; }
          50% { transform: translate(-1000px, 800px) rotate(-30deg); opacity: 0; }
          100% { opacity: 0; }
        }
        .animate-comet-slow {
          animation: comet-move-2 15s ease-in-out infinite;
          animation-delay: 0s;
        }
      `}</style>
    </div>
  );
};

/**
 * ==================================================================================
 * MAIN CODE LOGIC
 * ==================================================================================
 */

export default function Portfolio() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const typeSpeed = 80;
    const deleteSpeed = 40;
    const delay = 2000;
    const currentRole = PERSONAL_INFO.roles[roleIndex];

    const timeout = setTimeout(() => {
      if (!isDeleting) {
        if (displayText.length < currentRole.length) {
          setDisplayText(currentRole.slice(0, displayText.length + 1));
        } else {
          setTimeout(() => setIsDeleting(true), delay);
        }
      } else {
        if (displayText.length > 0) {
          setDisplayText(currentRole.slice(0, displayText.length - 1));
        } else {
          setIsDeleting(false);
          setRoleIndex((prev) => (prev + 1) % PERSONAL_INFO.roles.length);
        }
      }
    }, isDeleting ? deleteSpeed : typeSpeed);

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, roleIndex]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleCopyEmail = () => {
    const textarea = document.createElement('textarea');
    textarea.value = PERSONAL_INFO.email;
    document.body.appendChild(textarea);
    textarea.select();
    
    try {
      document.execCommand('copy');
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy', err);
    }
    
    document.body.removeChild(textarea);
  };

  const NavLink = ({ href, children, mobile = false }) => (
    <a 
      href={href}
      onClick={() => mobile && setIsMenuOpen(false)}
      className={`text-sm font-medium transition-colors duration-300 hover:text-emerald-400 ${
        mobile ? 'block py-4 text-lg border-b border-white/10' : 'text-slate-300'
      }`}
    >
      {children}
    </a>
  );

  return (
    <div className="min-h-screen text-slate-200 font-sans selection:bg-emerald-500/30 relative bg-transparent">
      <PovNightSkyBackground />
      <PortfolioChatbot />
      
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-black/90 backdrop-blur-md border-b border-white/10 py-4' : 'bg-transparent py-6'
      }`}>
        <div className="container mx-auto px-6 flex justify-between items-center">
          <a href="#" className="text-2xl font-bold tracking-tight text-white">
            {PERSONAL_INFO.name}<span className="text-emerald-500">.</span>
          </a>

          <div className="hidden md:flex space-x-8">
            <NavLink href="#about">About</NavLink>
            <NavLink href="#skills">Skills</NavLink>
            <NavLink href="#projects">Projects</NavLink>
            <NavLink href="#experience">Experience</NavLink>
            <NavLink href="#contact">Contact</NavLink>
          </div>

          <button 
            className="md:hidden text-white"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden absolute top-full left-0 w-full bg-black border-b border-white/10 px-6 py-4 shadow-2xl">
            <NavLink href="#about" mobile>About</NavLink>
            <NavLink href="#skills" mobile>Skills</NavLink>
            <NavLink href="#projects" mobile>Projects</NavLink>
            <NavLink href="#experience" mobile>Experience</NavLink>
            <NavLink href="#contact" mobile>Contact</NavLink>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-10 md:pt-48 md:pb-20 px-6 overflow-hidden z-10">
        <div className="container mx-auto max-w-4xl text-center relative z-10">
          <div className="mb-8 relative inline-block group">
            <div className="absolute inset-0 bg-emerald-500 rounded-full blur-xl opacity-20 group-hover:opacity-40 transition-opacity duration-500"></div>
            <img 
              src={PERSONAL_INFO.photo} 
              alt={PERSONAL_INFO.name}
              onError={(e) => {
                // Safety fallback: shows initials if the link ever breaks
                e.currentTarget.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(PERSONAL_INFO.name)}&background=10b981&color=fff&size=200`;
              }}
              className="relative w-32 h-32 md:w-40 md:h-40 rounded-full border-4 border-white/10 shadow-2xl object-cover object-[center_20%] mx-auto transition-transform duration-500 group-hover:scale-105"
            />
          </div>

          {/* Grouped Status & Location Badges */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-6 animate-fade-in-up">
            <div className="inline-flex items-center px-3 py-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-400 text-sm backdrop-blur-md">
              <span className="w-2 h-2 rounded-full bg-emerald-500 mr-2 animate-pulse"></span>
              Open to Work & Internships
            </div>
            <div className="inline-flex items-center px-3 py-1 rounded-full border border-white/10 bg-white/5 text-slate-300 text-sm backdrop-blur-md">
              <MapPin size={14} className="text-emerald-400 mr-2" />
              {PERSONAL_INFO.location}
            </div>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold text-white tracking-tight mb-6 leading-tight">
            Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-500">{PERSONAL_INFO.name}</span>
          </h1>
          
          {/* Interactive Typing Role Element */}
          <div className="text-xl md:text-2xl text-slate-400 mb-10 max-w-3xl mx-auto flex flex-col md:flex-row items-center justify-center gap-2 h-16 md:h-8">
            <span className="font-semibold text-emerald-400 min-w-[180px] text-center md:text-right flex items-center justify-center md:justify-end">
              {displayText}
              <span className="inline-block w-[3px] h-6 md:h-8 bg-emerald-400 ml-1 animate-pulse rounded-full"></span>
            </span>
            <span className="hidden md:inline text-white/20">|</span>
            <span className="text-center md:text-left">{PERSONAL_INFO.tagline}</span>
          </div>

          <div className="flex flex-col md:flex-row gap-4 justify-center items-center">
            <a href="#projects" className="px-8 py-3 bg-emerald-500 hover:bg-emerald-600 text-black font-semibold rounded-full transition-all transform hover:scale-105 flex items-center shadow-[0_0_20px_rgba(16,185,129,0.3)]">
              View Projects <ChevronRight className="ml-2 w-4 h-4" />
            </a>
            <a href={PERSONAL_INFO.resumeLink} target="_blank" rel="noopener noreferrer" className="px-8 py-3 bg-white/5 border border-white/10 hover:bg-white/10 text-white rounded-full transition-all flex items-center backdrop-blur-sm">
              Download CV <Download className="ml-2 w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* Embedded Marketing Video Component */}
      <section className="relative px-6 z-10 pb-20">
        <WorkflowVideo />
      </section>

      {/* About Section */}
      <section id="about" className="py-20 relative z-10">
        <div className="container mx-auto px-6 max-w-4xl">
          <h2 className="text-3xl font-bold text-white mb-8 flex items-center">
            <Brain className="mr-3 text-emerald-500" /> About Me
          </h2>
          <div className="bg-zinc-900/50 border border-white/10 rounded-2xl p-8 backdrop-blur-md shadow-2xl">
            <p className="text-lg text-slate-300 leading-relaxed">
              {ABOUT_ME.text}
            </p>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 relative z-10">
        <div className="container mx-auto px-6 max-w-6xl">
          <h2 className="text-3xl font-bold text-white mb-12 flex items-center">
            <Code2 className="mr-3 text-emerald-500" /> Technical Skills
          </h2>
          <div className="grid gap-8">
            {SKILLS.map((skillGroup, index) => (
              <div key={index} className="bg-zinc-900/50 backdrop-blur-sm border border-white/10 p-6 rounded-xl">
                <h3 className="text-xl font-semibold text-white mb-6 border-b border-white/10 pb-2 inline-block">
                  {skillGroup.category}
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
                  {skillGroup.items.map((skill, i) => (
                    <div key={i} className="flex flex-col items-center justify-center p-4 bg-black/40 rounded-xl hover:bg-zinc-800 hover:scale-105 transition-all duration-300 group border border-white/5 hover:border-emerald-500/30">
                      <div className="h-12 w-12 mb-3 flex items-center justify-center">
                        {skill.logo.startsWith('http') ? (
                          <img 
                            src={skill.logo} 
                            alt={skill.name} 
                            className="h-full w-full object-contain drop-shadow-[0_0_8px_rgba(255,255,255,0.2)]"
                          />
                        ) : (
                          <div className="text-emerald-400">
                             {skill.logo === 'icon-puzzle' && <Puzzle size={40} />}
                             {skill.logo === 'icon-message' && <MessageSquare size={40} />}
                             {skill.logo === 'icon-lightbulb' && <Lightbulb size={40} />}
                             {skill.logo === 'icon-statistics' && <Sigma size={40} />}
                          </div>
                        )}
                      </div>
                      <span className="text-sm font-medium text-slate-300 group-hover:text-emerald-400 transition-colors">
                        {skill.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 relative z-10">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-white mb-4 flex items-center">
              <BarChart3 className="mr-3 text-emerald-500" /> Featured Projects
            </h2>
            <p className="text-slate-400">Selected works demonstrating data analysis and machine learning capabilities.</p>
          </div>
          
          <div className="grid gap-8">
            {PROJECTS.map((project, index) => (
              <div key={index} className="group relative bg-zinc-900/50 backdrop-blur-md border border-white/10 rounded-2xl p-6 md:p-8 transition-all hover:border-emerald-500/30 hover:shadow-[0_0_30px_rgba(16,185,129,0.1)]">
                <div className="flex flex-col md:flex-row gap-8">
                  <div className="flex-1">
                    <div className="flex justify-between items-start mb-4">
                      <h3 className="text-2xl font-bold text-white group-hover:text-emerald-400 transition-colors">
                        {project.title}
                      </h3>
                      <div className="flex gap-3">
                        <a href={project.links.demo} target="_blank" rel="noopener noreferrer" className="p-2 bg-white/5 rounded-full hover:bg-emerald-500 hover:text-black transition-colors" title="Live Demo">
                          <ExternalLink size={20} />
                        </a>
                        <a href={project.links.code} target="_blank" rel="noopener noreferrer" className="p-2 bg-white/5 rounded-full hover:bg-white/20 transition-colors" title="View Code">
                          <Github size={20} />
                        </a>
                      </div>
                    </div>
                    <p className="text-slate-300 mb-4">{project.description}</p>
                    
                    <div className="grid md:grid-cols-2 gap-4 mb-6">
                      <div className="bg-black/40 p-4 rounded-lg border border-white/5">
                        <p className="text-xs text-emerald-500 font-bold uppercase mb-1">The Problem</p>
                        <p className="text-sm text-slate-400">{project.problem}</p>
                      </div>
                      <div className="bg-black/40 p-4 rounded-lg border border-white/5">
                        <p className="text-xs text-emerald-500 font-bold uppercase mb-1">The Insight</p>
                        <p className="text-sm text-slate-400">{project.solution}</p>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {project.tools.map((tool, i) => (
                        <span key={i} className="text-xs font-medium px-2 py-1 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience & Certificates */}
      <section id="experience" className="py-20 relative z-10">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="grid md:grid-cols-2 gap-12">
            
            {/* LEFT COLUMN: Experience */}
            <div>
              <h2 className="text-3xl font-bold text-white mb-8 flex items-center">
                <Terminal className="mr-3 text-emerald-500" /> Practical Experience
              </h2>
              <div className="space-y-8">
                {EXPERIENCE.map((exp, index) => (
                  <div key={index} className="border-l-2 border-white/10 pl-6 relative">
                    <div className="absolute w-3 h-3 bg-emerald-500 rounded-full -left-[7px] top-2 shadow-[0_0_10px_rgba(16,185,129,0.5)]"></div>
                    <h3 className="text-xl font-bold text-white">{exp.role}</h3>
                    <p className="text-emerald-400 text-sm mb-2">{exp.company} • {exp.period}</p>
                    <ul className="space-y-2">
                      {exp.points.map((point, i) => (
                        <li key={i} className="text-slate-400 text-sm flex items-start">
                          <span className="mr-2 mt-1.5 w-1 h-1 bg-slate-500 rounded-full min-w-[4px]"></span>
                          {point}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* RIGHT COLUMN: Certificates & Courses MERGED */}
            <div>
              <h2 className="text-3xl font-bold text-white mb-8 flex items-center">
                <Award className="mr-3 text-emerald-500" /> Certifications & Coursework
              </h2>
              <div className="grid gap-4">
                
                {/* Certifications Block */}
                {CERTIFICATES.map((cert, index) => (
                  <div key={`cert-${index}`} className="bg-zinc-900/50 backdrop-blur-sm border border-white/5 p-4 rounded-xl flex items-center hover:bg-white/5 transition-colors group">
                    <div className="p-3 bg-emerald-500/10 rounded-lg mr-4 group-hover:bg-emerald-500/20 transition-colors">
                      <Award className="text-emerald-500" size={24} />
                    </div>
                    <div>
                      <h4 className="font-semibold text-white">{cert.name}</h4>
                      <p className="text-sm text-slate-400">{cert.issuer}</p>
                    </div>
                  </div>
                ))}

                {/* Courses Block */}
                {COURSES.map((course, index) => (
                  <div key={`course-${index}`} className="bg-zinc-900/50 backdrop-blur-sm border border-white/5 p-4 rounded-xl flex items-center hover:bg-white/5 transition-colors group">
                    <div className="p-3 bg-blue-500/10 rounded-lg mr-4 group-hover:bg-blue-500/20 transition-colors">
                      <GraduationCap className="text-blue-400" size={24} />
                    </div>
                    <div>
                      <h4 className="font-semibold text-white">{course.name}</h4>
                      <p className="text-sm text-slate-400">{course.issuer}</p>
                    </div>
                  </div>
                ))}
                
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 border-t border-white/10 bg-black relative z-10">
        <div className="container mx-auto px-6 max-w-4xl text-center">
          <h2 className="text-4xl font-bold text-white mb-6">Let's Work Together</h2>
          <p className="text-slate-400 mb-6 text-lg">
            I'm currently available for full-time roles and internships. <br />
            Feel free to reach out if you have a question or just want to say hi!
          </p>
          
          <div className="mb-10 inline-block px-6 py-3 bg-zinc-900/50 rounded-xl border border-white/10">
            <p className="text-sm text-slate-400 mb-1">My Email Address</p>
            <p className="text-xl text-white font-mono">{PERSONAL_INFO.email}</p>
          </div>
          
          <div className="flex flex-col md:flex-row justify-center gap-6 mb-12">
            <button 
              onClick={handleCopyEmail} 
              className={`flex items-center justify-center px-8 py-4 font-bold rounded-full transition-all shadow-[0_0_20px_rgba(255,255,255,0.2)] ${
                copied 
                  ? 'bg-emerald-500 text-white hover:bg-emerald-600' 
                  : 'bg-white text-black hover:bg-gray-200'
              }`}
            >
              {copied ? <Check className="mr-2" /> : <Copy className="mr-2" />} 
              {copied ? "Email Copied!" : "Copy Email"}
            </button>
            <a href={PERSONAL_INFO.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center px-8 py-4 bg-[#0077b5] text-white font-bold rounded-full hover:bg-[#006396] transition-all">
              <Linkedin className="mr-2" /> LinkedIn
            </a>
            <a href={PERSONAL_INFO.github} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center px-8 py-4 bg-[#333] text-white font-bold rounded-full hover:bg-[#222] transition-all">
              <Github className="mr-2" /> GitHub
            </a>
          </div>

          <div className="pt-10 border-t border-white/10 text-slate-500 text-sm">
            <p>&copy; {new Date().getFullYear()} {PERSONAL_INFO.name}. Built with React & Tailwind.</p>
          </div>
        </div>
      </section>

    </div>
  );
}