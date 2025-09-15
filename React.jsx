import React, { useState, useRef, useEffect } from 'react';
import { Send, Mic, Camera, Paperclip, Smile, X, MoreVertical, Reply, Trash2, MessageCircle, Eye, EyeOff, History, User, Settings } from 'lucide-react';

// Images encodées en base64 pour simulation (remplacez par vos vraies images)
const IMAGES = {
  connexion: "data:image/svg+xml,%3Csvg width='400' height='300' xmlns='http://www.w3.org/2000/svg'%3E%3Cdefs%3E%3ClinearGradient id='bg' x1='0%25' y1='0%25' x2='100%25' y2='100%25'%3E%3Cstop offset='0%25' stop-color='%234c1d95'/%3E%3Cstop offset='50%25' stop-color='%236366f1'/%3E%3Cstop offset='100%25' stop-color='%23059669'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='100%25' height='100%25' fill='url(%23bg)'/%3E%3Ctext x='50%25' y='50%25' text-anchor='middle' dy='.3em' fill='white' font-size='24' font-family='Arial'%3EConnexion BG%3C/text%3E%3C/svg%3E",
  asuna: "data:image/svg+xml,%3Csvg width='80' height='80' xmlns='http://www.w3.org/2000/svg'%3E%3Ccircle cx='40' cy='40' r='35' fill='%23fbbf24'/%3E%3Ctext x='50%25' y='50%25' text-anchor='middle' dy='.3em' fill='white' font-size='32'%3EA%3C/text%3E%3C/svg%3E",
  milix: "data:image/svg+xml,%3Csvg width='80' height='80' xmlns='http://www.w3.org/2000/svg'%3E%3Ccircle cx='40' cy='40' r='35' fill='%236366f1'/%3E%3Ctext x='50%25' y='50%25' text-anchor='middle' dy='.3em' fill='white' font-size='32'%3EM%3C/text%3E%3C/svg%3E",
  background: "data:image/svg+xml,%3Csvg width='100' height='100' xmlns='http://www.w3.org/2000/svg'%3E%3Cdefs%3E%3CradialGradient id='mystical' cx='50%25' cy='50%25' r='70%25'%3E%3Cstop offset='0%25' stop-color='%230f172a'/%3E%3Cstop offset='40%25' stop-color='%231e293b'/%3E%3Cstop offset='70%25' stop-color='%236366f1' stop-opacity='0.3'/%3E%3Cstop offset='100%25' stop-color='%230f172a'/%3E%3C/radialGradient%3E%3C/defs%3E%3Crect width='100' height='100' fill='url(%23mystical)'/%3E%3C/svg%3E"
};

const MilixChatbotApp = () => {
  // États principaux
  const [currentPage, setCurrentPage] = useState('login');
  const [currentUser, setCurrentUser] = useState(null);
  const [isOpen, setIsOpen] = useState(false);
  
  // États de connexion et erreurs
  const [loginForm, setLoginForm] = useState({
    email: '',
    password: '',
    rememberMe: false
  });
  const [registerForm, setRegisterForm] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState('');
  const [registerError, setRegisterError] = useState('');
  
  // Simulation d'une base de données utilisateurs (en mémoire)
  const [users, setUsers] = useState([
    { email: 'demo@milix.com', password: 'demo123', name: 'Demo User' },
    { email: 'admin@milix.com', password: 'admin123', name: 'Admin' }
  ]);
  
  // États du chat
  const [messages, setMessages] = useState([]);
  const [inputText, setInputText] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [isVideoRecording, setIsVideoRecording] = useState(false);
  const [showEmojiPanel, setShowEmojiPanel] = useState(false);
  const [replyTo, setReplyTo] = useState(null);
  const [contextMenu, setContextMenu] = useState({ show: false, x: 0, y: 0, messageId: null });
  const [recordingTime, setRecordingTime] = useState(0);
  
  // Historique des conversations
  const [chatHistory, setChatHistory] = useState([
    {
      id: 1,
      date: "2024-01-15 14:30",
      preview: "Bonjour, comment puis-je vous aider aujourd'hui?",
      messages: []
    },
    {
      id: 2,
      date: "2024-01-14 09:15",
      preview: "Discussion sur les fonctionnalités IA...",
      messages: []
    }
  ]);
  const [showHistory, setShowHistory] = useState(false);
  
  const chatboxRef = useRef(null);
  const textareaRef = useRef(null);
  const mediaRecorderRef = useRef(null);
  const timerRef = useRef(null);

  const emojis = ["😀", "😃", "😄", "😁", "😆", "😅", "😂", "🙂", "😉", "😊", "😇", "🙃", "😍", "😘", "😗", "😚", "😙", "😋", "😛", "😜", "🤪", "🤨", "🧐", "🤓", "😎", "🥲", "😏", "😒", "😞", "😔", "😟", "😕", "🙁", "☹️", "😣", "😖", "😫", "😩", "🥺", "😢", "😭", "😤", "😠", "😡", "🤬", "🤯", "😳", "🥵", "🥶", "😱", "😨", "😰", "😥", "😓", "🤗", "🤔", "🤭", "🤫", "🤥", "😶", "😐", "😑", "❤️", "💔", "💖", "💕", "💞", "💓", "💗", "💘", "💝", "🎉", "🎊", "🎈", "🥳", "🎂", "🎁"];

  // Vérifier les infos sauvegardées au chargement
  useEffect(() => {
    const savedUser = localStorage.getItem('milixUser');
    const rememberMe = localStorage.getItem('milixRememberMe');
    
    if (savedUser && rememberMe === 'true') {
      const userData = JSON.parse(savedUser);
      setCurrentUser(userData);
      setCurrentPage('chat');
    }
  }, []);

  // Gestion de la connexion
  const handleLogin = (e) => {
    e.preventDefault();
    setLoginError('');
    
    if (!loginForm.email || !loginForm.password) {
      setLoginError('Veuillez remplir tous les champs');
      return;
    }
    
    const user = users.find(u => u.email === loginForm.email && u.password === loginForm.password);
    
    if (user) {
      const userData = {
        email: user.email,
        name: user.name,
        avatar: IMAGES.asuna
      };
      
      setCurrentUser(userData);
      
      if (loginForm.rememberMe) {
        localStorage.setItem('milixUser', JSON.stringify(userData));
        localStorage.setItem('milixRememberMe', 'true');
      }
      
      setCurrentPage('chat');
      setLoginForm({ email: '', password: '', rememberMe: false });
    } else {
      setLoginError('Email ou mot de passe incorrect');
    }
  };

  // Gestion de l'inscription
  const handleRegister = (e) => {
    e.preventDefault();
    setRegisterError('');
    
    console.log('Tentative d\'inscription avec:', registerForm.email);
    
    if (!registerForm.name || !registerForm.email || !registerForm.password || !registerForm.confirmPassword) {
      setRegisterError('Veuillez remplir tous les champs');
      return;
    }
    
    if (registerForm.password !== registerForm.confirmPassword) {
      setRegisterError('Les mots de passe ne correspondent pas');
      return;
    }
    
    if (registerForm.password.length < 6) {
      setRegisterError('Le mot de passe doit contenir au moins 6 caractères');
      return;
    }
    
    if (users.find(u => u.email === registerForm.email)) {
      setRegisterError('Cet email est déjà utilisé');
      return;
    }
    
    const newUser = {
      email: registerForm.email,
      password: registerForm.password,
      name: registerForm.name
    };
    
    console.log('Nouvel utilisateur créé:', newUser);
    setUsers(prev => [...prev, newUser]);
    
    const userData = {
      email: newUser.email,
      name: newUser.name,
      avatar: IMAGES.asuna
    };
    
    console.log('Inscription réussie, connexion automatique:', userData);
    setCurrentUser(userData);
    setCurrentPage('chat');
    setRegisterForm({ name: '', email: '', password: '', confirmPassword: '' });
    
    alert('Inscription réussie ! Vous êtes maintenant connecté.');
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setCurrentPage('login');
    setMessages([]);
    setIsOpen(false);
    localStorage.removeItem('milixUser');
    localStorage.removeItem('milixRememberMe');
  };

  // Fonctions du chat
  useEffect(() => {
    if (isOpen && messages.length === 0) {
      addMessage(`Bonjour ${currentUser?.name || 'utilisateur'} ! Comment puis-je vous aider aujourd'hui ?`, 'incoming');
    }
  }, [isOpen, messages.length, currentUser]);

  useEffect(() => {
    if (chatboxRef.current) {
      chatboxRef.current.scrollTop = chatboxRef.current.scrollHeight;
    }
  }, [messages]);

  const getCurrentTime = () => {
    return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const addMessage = (content, type, mediaType = null, replyToMsg = null) => {
    const newMessage = {
      id: Date.now() + Math.random(),
      content,
      type,
      time: getCurrentTime(),
      mediaType,
      replyTo: replyToMsg
    };
    setMessages(prev => [...prev, newMessage]);
  };

  const handleSendMessage = () => {
    if (!inputText.trim()) return;
    
    addMessage(inputText, 'outgoing', null, replyTo);
    setInputText('');
    setReplyTo(null);
    
    setTimeout(() => {
      addMessage("Merci pour votre message ! Je suis Milix 🤖. Mes fonctionnalités IA seront bientôt disponibles.", 'incoming');
    }, 1000);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      if (isRecording) {
        stopRecording();
      } else {
        handleSendMessage();
      }
    }
  };

  // Gestion de l'historique
  const saveConversationToHistory = () => {
    if (messages.length > 0) {
      const newHistory = {
        id: Date.now(),
        date: new Date().toLocaleString('fr-FR'),
        preview: messages[messages.length - 1]?.content?.substring(0, 50) + "...",
        messages: [...messages]
      };
      setChatHistory(prev => [newHistory, ...prev]);
      setMessages([]);
    }
  };

  const loadHistoryConversation = (historyItem) => {
    setMessages(historyItem.messages);
    setShowHistory(false);
    setIsOpen(true);
  };

  const deleteHistoryItem = (historyId) => {
    setChatHistory(prev => prev.filter(item => item.id !== historyId));
  };

  const clearAllHistory = () => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer tout l\'historique ?')) {
      setChatHistory([]);
    }
  };

  // Enregistrement audio
  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaRecorderRef.current = new MediaRecorder(stream);
      const chunks = [];

      mediaRecorderRef.current.ondataavailable = (e) => {
        if (e.data.size > 0) chunks.push(e.data);
      };

      mediaRecorderRef.current.onstop = () => {
        if (chunks.length > 0) {
          const audioBlob = new Blob(chunks, { type: 'audio/webm' });
          const audioUrl = URL.createObjectURL(audioBlob);
          addMessage(audioUrl, 'outgoing', 'audio', replyTo);
          setTimeout(() => addMessage("Merci pour votre note vocale ! 🎤", 'incoming'), 1000);
        }
        stream.getTracks().forEach(track => track.stop());
        setIsRecording(false);
        setRecordingTime(0);
        clearInterval(timerRef.current);
        setReplyTo(null);
      };

      mediaRecorderRef.current.start();
      setIsRecording(true);
      
      timerRef.current = setInterval(() => {
        setRecordingTime(prev => prev + 1);
      }, 1000);
      
    } catch (err) {
      alert("Erreur d'accès au microphone : " + err.message);
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== "inactive") {
      mediaRecorderRef.current.stop();
    }
  };

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const url = URL.createObjectURL(file);
    let mediaType = 'file';
    
    if (file.type.startsWith('image/')) mediaType = 'image';
    else if (file.type.startsWith('video/')) mediaType = 'video';
    else if (file.type.startsWith('audio/')) mediaType = 'audio';

    addMessage(url, 'outgoing', mediaType, replyTo);
    setTimeout(() => addMessage("J'ai bien reçu votre fichier ! 📎", 'incoming'), 1000);
    setReplyTo(null);
  };

  const handleContextMenu = (e, messageId) => {
    e.preventDefault();
    setContextMenu({
      show: true,
      x: e.pageX,
      y: e.pageY,
      messageId
    });
  };

  const handleReply = (messageId) => {
    const message = messages.find(m => m.id === messageId);
    if (message) {
      setReplyTo({
        id: messageId,
        content: message.content,
        type: message.type
      });
    }
    setContextMenu({ show: false, x: 0, y: 0, messageId: null });
    textareaRef.current?.focus();
  };

  const handleDeleteMessage = (messageId) => {
    setMessages(prev => prev.filter(m => m.id !== messageId));
    setContextMenu({ show: false, x: 0, y: 0, messageId: null });
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const renderMessageContent = (message) => {
    if (message.mediaType === 'image') {
      return <img src={message.content} alt="Uploadée" className="max-w-48 rounded-xl shadow-sm" />;
    } else if (message.mediaType === 'video') {
      return <video src={message.content} controls className="max-w-48 rounded-xl shadow-sm" />;
    } else if (message.mediaType === 'audio') {
      return <audio src={message.content} controls className="max-w-52" />;
    } else {
      return message.content;
    }
  };

  // Page de connexion ou d'inscription
  if (currentPage === 'login' || currentPage === 'register') {
    return (
      <div 
        className="min-h-screen bg-cover bg-center bg-no-repeat flex items-center justify-center p-4"
        style={{ backgroundImage: `url("${IMAGES.connexion}")` }}
      >
        <div className="absolute inset-0 bg-black/30"></div>
        
        <div className="relative bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl p-8 w-full max-w-md shadow-2xl">
          <div className="text-center mb-8">
            <img src={IMAGES.milix} alt="Milix" className="w-20 h-20 mx-auto mb-4 rounded-full shadow-lg" />
            <h1 className="text-3xl font-bold text-white mb-2">MILIX</h1>
            <p className="text-white/80">Votre assistant IA personnel</p>
          </div>

          {/* Formulaire de connexion */}
          {currentPage === 'login' && (
            <form onSubmit={handleLogin} className="space-y-6">
              {loginError && (
                <div className="bg-red-500/20 border border-red-500/50 text-red-200 px-4 py-3 rounded-xl text-sm">
                  {loginError}
                </div>
              )}
              
              <div className="space-y-4">
                <div className="relative">
                  <User className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white/70" size={20} />
                  <input
                    type="email"
                    placeholder="Email"
                    value={loginForm.email}
                    onChange={(e) => setLoginForm(prev => ({...prev, email: e.target.value}))}
                    className="w-full bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl pl-12 pr-4 py-4 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white/30 focus:border-transparent transition-all"
                    required
                  />
                </div>

                <div className="relative">
                  <svg className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white/70" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M6 10V8C6 5.79086 7.79086 4 10 4H14C16.2091 4 18 5.79086 18 8V10H19C19.5523 10 20 10.4477 20 11V19C20 19.5523 19.5523 20 19 20H5C4.44772 20 4 19.5523 4 19V11C4 10.4477 4.44772 10 5 10H6ZM8 8V10H16V8C16 6.89543 15.1046 6 14 6H10C8.89543 6 8 6.89543 8 8Z"/>
                  </svg>
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="Mot de passe"
                    value={loginForm.password}
                    onChange={(e) => setLoginForm(prev => ({...prev, password: e.target.value}))}
                    className="w-full bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl pl-12 pr-12 py-4 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white/30 focus:border-transparent transition-all"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white/70 hover:text-white transition-colors"
                  >
                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between text-sm text-white/80">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={loginForm.rememberMe}
                    onChange={(e) => setLoginForm(prev => ({...prev, rememberMe: e.target.checked}))}
                    className="w-4 h-4 text-indigo-600 bg-white/20 border-white/30 rounded focus:ring-indigo-500 focus:ring-2"
                  />
                  Se souvenir de moi
                </label>
                <button type="button" className="hover:text-white transition-colors">
                  Mot de passe oublié ?
                </button>
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-semibold py-4 rounded-2xl transition-all duration-200 transform hover:scale-105 shadow-lg"
              >
                Se connecter
              </button>

              <div className="text-center text-white/80 text-sm">
                Pas de compte ?{' '}
                <button 
                  type="button" 
                  onClick={() => setCurrentPage('register')}
                  className="text-white font-semibold hover:underline"
                >
                  Inscription
                </button>
              </div>

              <div className="text-center text-white/60 text-xs mt-6 space-y-1">
                <p>Comptes de démonstration :</p>
                <p><strong>demo@milix.com</strong> / demo123</p>
                <p><strong>admin@milix.com</strong> / admin123</p>
              </div>
            </form>
          )}

          {/* Formulaire d'inscription */}
          {currentPage === 'register' && (
            <form onSubmit={handleRegister} className="space-y-6">
              {registerError && (
                <div className="bg-red-500/20 border border-red-500/50 text-red-200 px-4 py-3 rounded-xl text-sm">
                  {registerError}
                </div>
              )}
              
              <div className="space-y-4">
                <div className="relative">
                  <User className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white/70" size={20} />
                  <input
                    type="text"
                    placeholder="Nom complet"
                    value={registerForm.name}
                    onChange={(e) => setRegisterForm(prev => ({...prev, name: e.target.value}))}
                    className="w-full bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl pl-12 pr-4 py-4 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white/30 focus:border-transparent transition-all"
                    required
                  />
                </div>

                <div className="relative">
                  <svg className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white/70" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M1.5 8.67V18c0 1.1.9 2 2 2h15c1.1 0 2-.9 2-2V8.67l-8.928 5.493a3 3 0 01-3.144 0L1.5 8.67z"/>
                    <path d="M22.5 6.908V6c0-1.1-.9-2-2-2h-15c-1.1 0-2 .9-2 2v.908l8.928 5.493a3 3 0 003.144 0L22.5 6.908z"/>
                  </svg>
                  <input
                    type="email"
                    placeholder="Email"
                    value={registerForm.email}
                    onChange={(e) => setRegisterForm(prev => ({...prev, email: e.target.value}))}
                    className="w-full bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl pl-12 pr-4 py-4 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white/30 focus:border-transparent transition-all"
                    required
                  />
                </div>

                <div className="relative">
                  <svg className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white/70" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M6 10V8C6 5.79086 7.79086 4 10 4H14C16.2091 4 18 5.79086 18 8V10H19C19.5523 10 20 10.4477 20 11V19C20 19.5523 19.5523 20 19 20H5C4.44772 20 4 19.5523 4 19V11C4 10.4477 4.44772 10 5 10H6ZM8 8V10H16V8C16 6.89543 15.1046 6 14 6H10C8.89543 6 8 6.89543 8 8Z"/>
                  </svg>
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="Mot de passe"
                    value={registerForm.password}
                    onChange={(e) => setRegisterForm(prev => ({...prev, password: e.target.value}))}
                    className="w-full bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl pl-12 pr-12 py-4 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white/30 focus:border-transparent transition-all"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white/70 hover:text-white transition-colors"
                  >
                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </div>

                <div className="relative">
                  <svg className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white/70" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M6 10V8C6 5.79086 7.79086 4 10 4H14C16.2091 4 18 5.79086 18 8V10H19C19.5523 10 20 10.4477 20 11V19C20 19.5523 19.5523 20 19 20H5C4.44772 20 4 19.5523 4 19V11C4 10.4477 4.44772 10 5 10H6ZM8 8V10H16V8C16 6.89543 15.1046 6 14 6H10C8.89543 6 8 6.89543 8 8Z"/>
                  </svg>
                  <input
                    type="password"
                    placeholder="Confirmer le mot de passe"
                    value={registerForm.confirmPassword}
                    onChange={(e) => setRegisterForm(prev => ({...prev, confirmPassword: e.target.value}))}
                    className="w-full bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl pl-12 pr-4 py-4 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white/30 focus:border-transparent transition-all"
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700 text-white font-semibold py-4 rounded-2xl transition-all duration-200 transform hover:scale-105 shadow-lg"
              >
                Créer un compte
              </button>

              <div className="text-center text-white/80 text-sm">
                Déjà un compte ?{' '}
                <button 
                  type="button" 
                  onClick={() => setCurrentPage('login')}
                  className="text-white font-semibold hover:underline"
                >
                  Se connecter
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    );
  }

  // Page principale du chat
  return (
    <div 
      className="min-h-screen bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: `url("${IMAGES.background}")` }}
    >
      {/* Header utilisateur */}
      <header className="bg-black/20 backdrop-blur-md border-b border-white/10 p-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <img src={currentUser?.avatar} alt="Avatar" className="w-10 h-10 rounded-full" />
            <div>
              <h2 className="text-white font-medium">Bonjour, {currentUser?.name}</h2>
              <p className="text-white/60 text-sm">Connecté à Milix</p>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <button
              onClick={() => setShowHistory(true)}
              className="flex items-center gap-2 px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-xl transition-all"
            >
              <History size={18} />
              Historique
            </button>
            <button
              onClick={handleLogout}
              className="px-4 py-2 bg-red-500/80 hover:bg-red-500 text-white rounded-xl transition-all"
            >
              Déconnexion
            </button>
          </div>
        </div>
      </header>

      {/* Panel d'historique */}
      {showHistory && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[80vh] overflow-hidden">
            <div className="flex items-center justify-between p-6 border-b">
              <h3 className="text-xl font-semibold text-gray-800">Historique des conversations</h3>
              <button onClick={() => setShowHistory(false)} className="text-gray-500 hover:text-gray-700">
                <X size={24} />
              </button>
            </div>
            
            <div className="p-6 overflow-y-auto max-h-96">
              {chatHistory.length === 0 ? (
                <p className="text-gray-500 text-center py-8">Aucune conversation sauvegardée</p>
              ) : (
                <div className="space-y-3">
                  {chatHistory.map(item => (
                    <div key={item.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
                      <div className="flex-1 cursor-pointer" onClick={() => loadHistoryConversation(item)}>
                        <div className="text-sm text-gray-500 mb-1">{item.date}</div>
                        <div className="text-gray-800 font-medium">{item.preview}</div>
                      </div>
                      <button
                        onClick={() => deleteHistoryItem(item.id)}
                        className="ml-4 p-2 text-red-500 hover:text-red-700 hover:bg-red-50 rounded-lg transition-all"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
            
            {chatHistory.length > 0 && (
              <div className="p-6 border-t bg-gray-50">
                <button
                  onClick={clearAllHistory}
                  className="w-full bg-red-500 hover:bg-red-600 text-white py-3 rounded-xl transition-all"
                >
                  Supprimer tout l'historique
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Bouton toggle chatbot */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed right-8 bottom-8 w-16 h-16 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white rounded-full shadow-2xl flex items-center justify-center transition-all duration-300 hover:scale-110 z-40"
      >
        {isOpen ? <X size={28} /> : <MessageCircle size={28} />}
      </button>

      {/* Interface chatbot */}
      {isOpen && (
        <div className="fixed right-8 bottom-28 w-[28rem] h-[38rem] bg-white/95 backdrop-blur-xl rounded-3xl shadow-2xl flex flex-col overflow-hidden z-30 border border-white/20">
          
          {/* Header du chat */}
          <header className="bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-700 p-5 flex items-center gap-4">
            <img src={IMAGES.milix} alt="Milix" className="w-12 h-12 rounded-full border-2 border-white/30" />
            <div className="flex-1">
              <h2 className="text-white font-semibold text-lg">MILIX</h2>
              <p className="text-white/80 text-sm">Assistant IA en ligne</p>
            </div>
            <button 
              onClick={saveConversationToHistory}
              className="text-white/80 hover:text-white transition-colors p-2"
              title="Sauvegarder et nouvelle conversation"
            >
              <Settings size={20} />
            </button>
          </header>

          {/* Messages */}
          <div ref={chatboxRef} className="flex-1 overflow-y-auto p-5 space-y-4 bg-gradient-to-b from-white/50 to-white/80">
            {messages.map(message => (
              <div
                key={message.id}
                className={`flex ${message.type === 'outgoing' ? 'justify-end' : 'justify-start'}`}
                onContextMenu={(e) => handleContextMenu(e, message.id)}
              >
                <div className={`max-w-xs px-4 py-3 rounded-2xl relative shadow-sm ${
                  message.type === 'outgoing' 
                    ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white' 
                    : 'bg-white text-gray-800 border border-gray-200'
                }`}>
                  {message.replyTo && (
                    <div className={`mb-2 p-2 rounded-lg border-l-2 text-xs opacity-75 ${
                      message.type === 'outgoing' 
                        ? 'border-indigo-300 bg-indigo-500/20' 
                        : 'border-gray-400 bg-gray-100'
                    }`}>
                      ↳ {message.replyTo.content?.substring(0, 40)}...
                    </div>
                  )}
                  
                  <div className="break-words">
                    {renderMessageContent(message)}
                  </div>
                  
                  <span className={`text-xs opacity-70 absolute bottom-1 right-3 ${
                    message.type === 'outgoing' ? 'text-white/70' : 'text-gray-500'
                  }`}>
                    {message.time}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Aperçu de réponse */}
          {replyTo && (
            <div className="mx-5 mb-3 bg-indigo-50 border-l-4 border-indigo-600 p-3 rounded-r-xl flex items-center justify-between">
              <div className="flex-1">
                <div className="text-xs text-indigo-600 font-medium mb-1">Répondre à :</div>
                <div className="text-sm text-gray-700 truncate">{replyTo.content}</div>
              </div>
              <button onClick={() => setReplyTo(null)} className="text-gray-400 hover:text-gray-600">
                <X size={18} />
              </button>
            </div>
          )}

          {/* Interface d'enregistrement */}
          {isRecording && (
            <div className="mx-5 mb-3 bg-red-50 border border-red-200 rounded-xl p-4 flex items-center gap-3">
              <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
              <span className="text-red-700 font-medium flex-1">Enregistrement: {formatTime(recordingTime)}</span>
              <button 
                onClick={stopRecording}
                className="text-red-500 hover:text-red-700 transition-colors"
              >
                <X size={20} />
              </button>
            </div>
          )}

          {/* Panel emoji */}
          {showEmojiPanel && (
            <div className="absolute bottom-20 right-5 w-72 h-52 bg-white rounded-2xl shadow-2xl border p-3 grid grid-cols-8 gap-2 overflow-y-auto z-50">
              {emojis.map(emoji => (
                <button
                  key={emoji}
                  onClick={() => {
                    setInputText(prev => prev + emoji);
                    setShowEmojiPanel(false);
                    textareaRef.current?.focus();
                  }}
                  className="hover:bg-gray-100 rounded-lg p-2 text-lg transition-colors"
                >
                  {emoji}
                </button>
              ))}
            </div>
          )}

          {/* Zone de saisie */}
          <div className="p-5 bg-white/90 border-t border-gray-200/50">
            <div className="flex items-end gap-2">
              <div className="flex-1">
                <textarea
                  ref={textareaRef}
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  onKeyDown={handleKeyPress}
                  placeholder="Tapez votre message..."
                  className="w-full resize-none border border-gray-300 rounded-2xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent max-h-24 transition-all"
                  rows={1}
                />
              </div>
              
              <div className="flex gap-1">
                <input
                  type="file"
                  onChange={handleFileUpload}
                  className="hidden"
                  id="file-input"
                  accept="image/*,video/*,audio/*"
                />
                <label htmlFor="file-input" className="p-2 text-gray-500 hover:text-indigo-600 cursor-pointer transition-colors">
                  <Paperclip size={20} />
                </label>
                
                <button
                  onClick={() => setShowEmojiPanel(!showEmojiPanel)}
                  className="p-2 text-gray-500 hover:text-indigo-600 transition-colors"
                >
                  <Smile size={20} />
                </button>
                
                {!isRecording && !inputText.trim() ? (
                  <button
                    onClick={startRecording}
                    className="p-2 text-gray-500 hover:text-red-600 transition-colors"
                    title="Enregistrement vocal"
                  >
                    <Mic size={20} />
                  </button>
                ) : (
                  <button
                    onClick={isRecording ? stopRecording : handleSendMessage}
                    className="p-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl hover:from-indigo-700 hover:to-purple-700 transition-all"
                  >
                    <Send size={20} />
                  </button>
                )}
                
                <button
                  onClick={() => alert('Enregistrement vidéo bientôt disponible !')}
                  className="p-2 text-gray-500 hover:text-indigo-600 transition-colors"
                  title="Enregistrement vidéo"
                >
                  <Camera size={20} />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Menu contextuel */}
      {contextMenu.show && (
        <div 
          className="fixed bg-white rounded-xl shadow-2xl border py-2 z-50 min-w-32"
          style={{ left: contextMenu.x, top: contextMenu.y }}
          onClick={(e) => e.stopPropagation()}
        >
          <button
            onClick={() => handleReply(contextMenu.messageId)}
            className="flex items-center gap-3 w-full px-4 py-2 text-sm hover:bg-gray-100 transition-colors"
          >
            <Reply size={16} />
            Répondre
          </button>
          <button
            onClick={() => handleDeleteMessage(contextMenu.messageId)}
            className="flex items-center gap-3 w-full px-4 py-2 text-sm hover:bg-gray-100 text-red-600 transition-colors"
          >
            <Trash2 size={16} />
            Supprimer
          </button>
        </div>
      )}

      {/* Overlay pour fermer le menu contextuel */}
      {contextMenu.show && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setContextMenu({ show: false, x: 0, y: 0, messageId: null })}
        />
      )}

      {/* Overlay pour fermer le panel emoji */}
      {showEmojiPanel && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setShowEmojiPanel(false)}
        />
      )}
    </div>
  );
};

export default MilixChatbotApp;