import React, { useState, useRef, useEffect, useCallback } from 'react';
import { 
  MessageCircle, X, Send, Mic, Camera, Paperclip, Smile, 
  Reply, Trash2, History, Settings, MicOff, VideoOff,
  Play, Pause, Download, Eye, EyeOff
} from 'lucide-react';

const MilixChatbot = () => {
  // États principaux
  const [isOpen, setIsOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [messages, setMessages] = useState([]);
  const [inputText, setInputText] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [isVideoRecording, setIsVideoRecording] = useState(false);
  const [showEmojis, setShowEmojis] = useState(false);
  const [showHistory, setShowHistory] = useState(false);
  const [currentReply, setCurrentReply] = useState(null);
  const [contextMenu, setContextMenu] = useState({ show: false, x: 0, y: 0, messageId: null });
  const [chatHistory, setChatHistory] = useState([]);
  const [recordingTime, setRecordingTime] = useState(0);
  const [showPassword, setShowPassword] = useState(false);
  
  // Refs
  const chatboxRef = useRef(null);
  const fileInputRef = useRef(null);
  const videoRef = useRef(null);
  const mediaRecorderRef = useRef(null);
  const videoRecorderRef = useRef(null);
  const videoStreamRef = useRef(null);
  const recordingTimer = useRef(null);
  const audioChunksRef = useRef([]);
  const videoChunksRef = useRef([]);
  
  // Données utilisateur
  const [loginData, setLoginData] = useState({
    email: '',
    password: '',
    rememberMe: false
  });

  // Emojis populaires organisés par catégories
  const emojiCategories = {
    smileys: ['😀', '😃', '😄', '😁', '😆', '😅', '😂', '🤣', '🙂', '😉', '😊', '😇', '🙃', '😍', '🥰', '😘', '😗', '😚', '😙', '😋'],
    gestures: ['👍', '👎', '👌', '✌️', '🤞', '🤟', '🤘', '🤙', '👈', '👉', '👆', '🖕', '👇', '☝️', '👋', '🤚', '🖐️', '✋', '🖖', '👏'],
    hearts: ['❤️', '🧡', '💛', '💚', '💙', '💜', '🖤', '🤍', '🤎', '💔', '❣️', '💕', '💞', '💓', '💗', '💖', '💘', '💝', '💟', '♥️'],
    objects: ['🎉', '🎊', '🎁', '🎈', '🎀', '🎂', '🍰', '🧁', '🍭', '🍬', '🍫', '🍿', '🎵', '🎶', '🎸', '🥳', '⭐', '✨', '💫', '⚡']
  };

  // Utilitaires
  const getTime = () => new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  
  const scrollToBottom = useCallback(() => {
    if (chatboxRef.current) {
      setTimeout(() => {
        chatboxRef.current.scrollTop = chatboxRef.current.scrollHeight;
      }, 100);
    }
  }, []);

  // Gestion de la connexion
  const handleLogin = () => {
    if (loginData.email && loginData.password) {
      setIsLoggedIn(true);
      setIsOpen(true);
      // Simulation de chargement
      setTimeout(() => {
        addMessage("Bonjour ! Je suis Milix, votre assistant IA. Comment puis-je vous aider aujourd'hui ?", 'incoming');
      }, 1000);
    }
  };

  const handleLogout = () => {
    // Sauvegarder la session actuelle avant de se déconnecter
    if (messages.length > 0) {
      saveCurrentSession();
    }
    setIsLoggedIn(false);
    setIsOpen(false);
    setMessages([]);
    setCurrentReply(null);
    setInputText('');
  };

  // Gestion des sessions d'historique
  const saveCurrentSession = () => {
    if (messages.length === 0) return;
    
    const sessionData = {
      id: Date.now(),
      date: new Date().toLocaleString(),
      preview: messages[0]?.content?.substring(0, 50) + "..." || "Nouvelle conversation",
      messages: [...messages],
      timestamp: Date.now()
    };
    
    setChatHistory(prev => [sessionData, ...prev]);
  };

  const loadSession = (sessionId) => {
    const session = chatHistory.find(s => s.id === sessionId);
    if (session) {
      setMessages([...session.messages]);
      scrollToBottom();
      setShowHistory(false);
    }
  };

  const deleteSession = (sessionId) => {
    setChatHistory(prev => prev.filter(s => s.id !== sessionId));
  };

  const clearAllHistory = () => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer tout l\'historique ?')) {
      setChatHistory([]);
    }
  };

  // Gestion des messages
  const addMessage = useCallback((content, type = 'outgoing', messageType = 'text', repliedTo = null) => {
    const newMessage = {
      id: Date.now() + Math.random(),
      content,
      type,
      messageType,
      time: getTime(),
      repliedTo
    };
    
    setMessages(prev => [...prev, newMessage]);
    scrollToBottom();
    
    if (type === 'outgoing') {
      setCurrentReply(null);
      // Simulation de réponse du bot avec délai réaliste
      setTimeout(() => {
        const responses = [
          "Merci pour votre message ! Je suis Milix, votre assistant IA. Comment puis-je vous aider davantage ?",
          "C'est très intéressant ! Pouvez-vous me donner plus de détails ?",
          "Je comprends votre demande. Voici ce que je peux vous proposer...",
          "Excellente question ! Laissez-moi réfléchir à la meilleure réponse.",
          "J'ai bien reçu votre message. Que souhaitez-vous savoir d'autre ?",
          "Merci de faire confiance à Milix ! Y a-t-il autre chose que je puisse faire pour vous ?"
        ];
        const randomResponse = responses[Math.floor(Math.random() * responses.length)];
        addMessage(randomResponse, 'incoming');
      }, 1000 + Math.random() * 2000); // Délai entre 1-3 secondes
    }
  }, [scrollToBottom]);

  const sendMessage = () => {
    if (!inputText.trim()) return;
    
    addMessage(inputText, 'outgoing', 'text', currentReply);
    setInputText('');
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      if (isRecording) {
        stopRecording();
      } else {
        sendMessage();
      }
    }
  };

  // Gestion de l'enregistrement vocal
  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaRecorderRef.current = new MediaRecorder(stream);
      audioChunksRef.current = [];
      
      mediaRecorderRef.current.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };
      
      mediaRecorderRef.current.onstop = () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
        const audioUrl = URL.createObjectURL(audioBlob);
        const audioElement = `
          <div class="voice-message bg-purple-100 p-3 rounded-lg">
            <div class="flex items-center gap-2 mb-2">
              <div class="w-2 h-2 bg-purple-500 rounded-full"></div>
              <span class="text-sm text-purple-700">Message vocal</span>
              <span class="text-xs text-gray-500">${Math.floor(recordingTime)}s</span>
            </div>
            <audio controls class="w-full">
              <source src="${audioUrl}" type="audio/webm">
              Votre navigateur ne supporte pas l'audio.
            </audio>
          </div>
        `;
        addMessage(audioElement, 'outgoing', 'audio', currentReply);
        
        // Nettoyer le stream
        stream.getTracks().forEach(track => track.stop());
      };
      
      setIsRecording(true);
      setRecordingTime(0);
      mediaRecorderRef.current.start();
      
      // Timer pour l'enregistrement
      recordingTimer.current = setInterval(() => {
        setRecordingTime(prev => prev + 1);
      }, 1000);
      
    } catch (err) {
      console.error('Erreur d\'accès au microphone:', err);
      alert('Impossible d\'accéder au microphone. Vérifiez vos autorisations.');
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      clearInterval(recordingTimer.current);
      setRecordingTime(0);
    }
  };

  // Gestion de l'enregistrement vidéo
  const startVideoRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { width: 640, height: 480 }, 
        audio: true 
      });
      
      videoStreamRef.current = stream;
      videoRecorderRef.current = new MediaRecorder(stream);
      videoChunksRef.current = [];
      
      // Afficher la preview vidéo
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
      
      videoRecorderRef.current.ondataavailable = (event) => {
        if (event.data.size > 0) {
          videoChunksRef.current.push(event.data);
        }
      };
      
      videoRecorderRef.current.onstop = () => {
        const videoBlob = new Blob(videoChunksRef.current, { type: 'video/webm' });
        const videoUrl = URL.createObjectURL(videoBlob);
        const videoElement = `
          <div class="video-message bg-blue-100 p-3 rounded-lg">
            <div class="flex items-center gap-2 mb-2">
              <div class="w-2 h-2 bg-blue-500 rounded-full"></div>
              <span class="text-sm text-blue-700">Message vidéo</span>
            </div>
            <video controls class="w-full max-w-xs rounded-lg">
              <source src="${videoUrl}" type="video/webm">
              Votre navigateur ne supporte pas la vidéo.
            </video>
          </div>
        `;
        addMessage(videoElement, 'outgoing', 'video', currentReply);
        
        // Nettoyer le stream
        if (videoStreamRef.current) {
          videoStreamRef.current.getTracks().forEach(track => track.stop());
          videoStreamRef.current = null;
        }
      };
      
      setIsVideoRecording(true);
      videoRecorderRef.current.start();
      
      // Arrêt automatique après 30 secondes
      setTimeout(() => {
        if (isVideoRecording && videoRecorderRef.current?.state === 'recording') {
          stopVideoRecording();
        }
      }, 30000);
      
    } catch (err) {
      console.error('Erreur d\'accès à la caméra:', err);
      alert('Impossible d\'accéder à la caméra. Vérifiez vos autorisations.');
    }
  };

  const stopVideoRecording = () => {
    if (videoRecorderRef.current && isVideoRecording) {
      videoRecorderRef.current.stop();
      setIsVideoRecording(false);
      
      // Cacher la preview
      if (videoRef.current) {
        videoRef.current.srcObject = null;
      }
    }
  };

  // Gestion de l'upload de fichiers
  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const maxSize = 10 * 1024 * 1024; // 10MB
    if (file.size > maxSize) {
      alert('Le fichier est trop volumineux. Taille maximum : 10MB');
      return;
    }

    const fileUrl = URL.createObjectURL(file);
    let content = '';
    
    if (file.type.startsWith('image/')) {
      content = `
        <div class="file-message">
          <img src="${fileUrl}" class="max-w-xs rounded-lg shadow-md cursor-pointer hover:shadow-lg transition-shadow" 
               alt="Image partagée" onclick="window.open('${fileUrl}', '_blank')" />
          <div class="text-xs text-gray-500 mt-1">${file.name}</div>
        </div>
      `;
    } else if (file.type.startsWith('video/')) {
      content = `
        <div class="file-message">
          <video controls class="max-w-xs rounded-lg shadow-md">
            <source src="${fileUrl}" type="${file.type}">
            Votre navigateur ne supporte pas cette vidéo.
          </video>
          <div class="text-xs text-gray-500 mt-1">${file.name}</div>
        </div>
      `;
    } else if (file.type.startsWith('audio/')) {
      content = `
        <div class="file-message bg-green-100 p-3 rounded-lg">
          <div class="flex items-center gap-2 mb-2">
            <div class="w-2 h-2 bg-green-500 rounded-full"></div>
            <span class="text-sm text-green-700">Fichier audio</span>
          </div>
          <audio controls class="w-full">
            <source src="${fileUrl}" type="${file.type}">
            Votre navigateur ne supporte pas cet audio.
          </audio>
          <div class="text-xs text-gray-500 mt-1">${file.name}</div>
        </div>
      `;
    } else {
      content = `
        <div class="file-message bg-gray-100 p-3 rounded-lg flex items-center gap-2">
          <div class="text-gray-600">📎</div>
          <div>
            <div class="font-medium">${file.name}</div>
            <div class="text-xs text-gray-500">${(file.size / 1024).toFixed(1)} KB</div>
          </div>
        </div>
      `;
    }
    
    addMessage(content, 'outgoing', 'file', currentReply);
    e.target.value = '';
  };

  // Gestion du menu contextuel
  const handleContextMenu = (e, messageId) => {
    e.preventDefault();
    const rect = chatboxRef.current?.getBoundingClientRect();
    const x = Math.min(e.clientX, window.innerWidth - 150);
    const y = Math.min(e.clientY, window.innerHeight - 100);
    
    setContextMenu({
      show: true,
      x: x,
      y: y,
      messageId
    });
  };

  const handleReply = (messageId) => {
    const message = messages.find(m => m.id === messageId);
    if (message) {
      const cleanText = message.content.replace(/<[^>]*>/g, '').trim();
      setCurrentReply({
        id: messageId,
        text: cleanText.length > 100 ? cleanText.substring(0, 100) + '...' : cleanText
      });
    }
    setContextMenu({ show: false, x: 0, y: 0, messageId: null });
  };

  const handleDeleteMessage = (messageId) => {
    if (window.confirm('Supprimer ce message ?')) {
      setMessages(prev => prev.filter(m => m.id !== messageId));
    }
    setContextMenu({ show: false, x: 0, y: 0, messageId: null });
  };

  // Gestion des emojis
  const handleEmojiSelect = (emoji) => {
    setInputText(prev => prev + emoji);
    setShowEmojis(false);
    // Focus sur le textarea après sélection d'emoji
    setTimeout(() => {
      const textarea = document.querySelector('textarea');
      if (textarea) textarea.focus();
    }, 100);
  };

  // Effets pour la gestion des événements
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (!e.target.closest('.context-menu') && !e.target.closest('.message-bubble')) {
        setContextMenu({ show: false, x: 0, y: 0, messageId: null });
      }
      if (!e.target.closest('.emoji-panel') && !e.target.closest('.emoji-button')) {
        setShowEmojis(false);
      }
    };
    
    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, []);

  // Nettoyage des ressources à la fermeture
  useEffect(() => {
    return () => {
      if (recordingTimer.current) {
        clearInterval(recordingTimer.current);
      }
      if (videoStreamRef.current) {
        videoStreamRef.current.getTracks().forEach(track => track.stop());
      }
    };
  }, []);

  // Écran de connexion
  if (!isLoggedIn) {
    return (
      <div 
        className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900"
        style={{
          backgroundImage: `url('/assets/Connexion.jpg'), linear-gradient(135deg, #667eea 0%, #764ba2 100%)`,
          backgroundBlendMode: 'overlay',
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        <div className="glass p-8 rounded-3xl w-full max-w-md shadow-2xl animate-fade-in">
          <div className="text-center mb-8">
            <div className="w-20 h-20 mx-auto mb-4 bg-gradient-to-r from-purple-400 to-blue-400 rounded-full flex items-center justify-center shadow-lg">
              <MessageCircle size={32} className="text-white" />
            </div>
            <h1 className="text-3xl font-bold text-white mb-2">Milix Chat</h1>
            <p className="text-white/70">Votre assistant IA intelligent</p>
          </div>
          
          <div className="space-y-6">
            <div className="relative">
              <input
                type="email"
                placeholder="Email"
                value={loginData.email}
                onChange={(e) => setLoginData(prev => ({ ...prev, email: e.target.value }))}
                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/50 focus:outline-none focus:border-white/40 transition-colors"
                required
              />
            </div>
            
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Mot de passe"
                value={loginData.password}
                onChange={(e) => setLoginData(prev => ({ ...prev, password: e.target.value }))}
                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/50 focus:outline-none focus:border-white/40 transition-colors pr-12"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-white/50 hover:text-white/70 transition-colors"
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
            
            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center text-white/70 cursor-pointer">
                <input
                  type="checkbox"
                  checked={loginData.rememberMe}
                  onChange={(e) => setLoginData(prev => ({ ...prev, rememberMe: e.target.checked }))}
                  className="mr-2 rounded accent-purple-500"
                />
                Se souvenir de moi
              </label>
              <a href="#" className="text-blue-300 hover:text-blue-200 transition-colors">
                Mot de passe oublié ?
              </a>
            </div>
            
            <button
              onClick={handleLogin}
              disabled={!loginData.email || !loginData.password}
              className="w-full bg-gradient-to-r from-purple-500 to-blue-500 text-white py-3 rounded-xl font-semibold hover:from-purple-600 hover:to-blue-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all transform hover:scale-[1.02] shadow-lg"
            >
              Se connecter
            </button>
          </div>
          
          <p className="text-center text-white/70 text-sm mt-6">
            Pas de compte ? <a href="#" className="text-blue-300 hover:text-blue-200 font-semibold transition-colors">S'inscrire</a>
          </p>
        </div>
      </div>
    );
  }

  return (
    <div 
      className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900"
      style={{
        backgroundImage: `url('/assets/Asuna.jpg'), linear-gradient(135deg, #2D3748 0%, #1A202C 100%)`,
        backgroundBlendMode: 'overlay',
        backgroundSize: 'cover',
        backgroundPosition: 'center'
      }}
    >
      
      {/* Bouton Toggle Chat */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`fixed bottom-6 right-6 w-14 h-14 bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center z-50 animate-pulse-glow ${isOpen ? 'rotate-180' : ''}`}
      >
        {isOpen ? <X size={24} /> : <MessageCircle size={24} />}
      </button>

      {/* Panneau d'historique */}
      {showHistory && (
        <div className="fixed left-4 top-1/2 -translate-y-1/2 w-80 glass rounded-2xl shadow-xl p-4 z-40 max-h-96 overflow-hidden animate-slide-in">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-white flex items-center gap-2">
              <History size={18} />
              Historique
            </h3>
            <div className="flex items-center gap-2">
              <button
                onClick={clearAllHistory}
                className="text-red-400 hover:text-red-300 transition-colors"
                title="Effacer tout"
              >
                <Trash2 size={16} />
              </button>
              <button
                onClick={() => setShowHistory(false)}
                className="text-gray-400 hover:text-white transition-colors"
              >
                <X size={18} />
              </button>
            </div>
          </div>
          <div className="space-y-2 overflow-y-auto max-h-64">
            {chatHistory.map((chat) => (
              <div key={chat.id} className="bg-white/10 rounded-lg p-3 cursor-pointer hover:bg-white/20 transition-colors group">
                <div onClick={() => loadSession(chat.id)}>
                  <p className="text-white text-sm truncate">{chat.preview}</p>
                  <span className="text-white/50 text-xs">{chat.date}</span>
                </div>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    deleteSession(chat.id);
                  }}
                  className="opacity-0 group-hover:opacity-100 float-right text-red-400 hover:text-red-300 transition-all"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            ))}
            {chatHistory.length === 0 && (
              <p className="text-white/50 text-center py-8">Aucun historique disponible</p>
            )}
          </div>
        </div>
      )}

      {/* Interface Chat */}
      {isOpen && (
        <div className="fixed bottom-20 right-6 w-96 h-[600px] chatbot-container glass rounded-2xl shadow-2xl overflow-hidden z-40 border border-white/20 animate-slide-in">
          
          {/* Header */}
          <div className="bg-gradient-to-r from-purple-500 to-blue-500 p-4 text-white">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center relative">
                  <img src="/assets/Milix.jpg" alt="Milix" className="w-full h-full rounded-full object-cover" 
                       onError={(e) => { e.target.style.display = 'none'; e.target.nextSibling.style.display = 'flex'; }} />
                  <span className="text-sm font-bold hidden">M</span>
                  <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-400 border-2 border-white rounded-full"></div>
                </div>
                <div>
                  <h2 className="font-semibold">MILIX</h2>
                  <p className="text-xs opacity-75">En ligne • Assistant IA</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setShowHistory(!showHistory)}
                  className="p-2 hover:bg-white/20 rounded-lg transition-colors"
                  title="Historique"
                >
                  <History size={18} />
                </button>
                <button
                  onClick={handleLogout}
                  className="p-2 hover:bg-white/20 rounded-lg transition-colors"
                  title="Paramètres"
                >
                  <Settings size={18} />
                </button>
              </div>
            </div>
          </div>

          {/* Messages */}
          <div ref={chatboxRef} className="flex-1 p-4 overflow-y-auto h-96 space-y-4 bg-white/5">
            {messages.length === 0 && (
              <div className="text-center text-white/70 mt-8 animate-fade-in">
                <MessageCircle size={48} className="mx-auto mb-4 opacity-30" />
                <p>Bonjour ! Comment puis-je vous aider aujourd'hui ?</p>
                <div className="mt-4 space-x-2">
                  <button 
                    onClick={() => addMessage("Bonjour Milix !", 'outgoing')}
                    className="px-3 py-1 bg-white/10 rounded-full text-xs hover:bg-white/20 transition-colors"
                  >
                    Saluer
                  </button>
                  <button 
                    onClick={() => addMessage("Que peux-tu faire ?", 'outgoing')}
                    className="px-3 py-1 bg-white/10 rounded-full text-xs hover:bg-white/20 transition-colors"
                  >
                    Aide
                  </button>
                </div>
              </div>
            )}
            
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.type === 'outgoing' ? 'justify-end' : 'justify-start'} animate-fade-in`}
                onContextMenu={(e) => handleContextMenu(e, message.id)}
              >
                <div className={`message-bubble ${message.type} relative group shadow-md`}>
                  {message.repliedTo && (
                    <div className="reply-preview mb-2 p-2 bg-gray-100 rounded text-sm text-gray-600">
                      <div className="font-medium">Réponse à :</div>
                      {message.repliedTo.text}
                    </div>
                  )}
                  {message.messageType === 'text' ? (
                    <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                  ) : (
                    <div dangerouslySetInnerHTML={{ __html: message.content }} />
                  )}
                  <span className="message-time text-xs opacity-50 mt-1 block">
                    {message.time}
                  </span>
                </div>
              </div>
            ))}
            
            {/* Preview vidéo pendant l'enregistrement */}
            {isVideoRecording && (
              <div className="flex justify-end">
                <div className="bg-red-100 p-3 rounded-lg">
                  <div className="flex items-center gap-2 mb-2 text-red-600">
                    <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                    <span className="text-sm font-medium">Enregistrement vidéo...</span>
                  </div>
                  <video 
                    ref={videoRef} 
                    autoPlay 
                    muted 
                    playsInline 
                    className="w-32 h-24 bg-black rounded object-cover"
                  />
                  <button 
                    onClick={stopVideoRecording}
                    className="mt-2 w-full bg-red-500 text-white py-1 px-3 rounded text-sm hover:bg-red-600 transition-colors"
                  >
                    Arrêter
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Aperçu réponse */}
          {currentReply && (
            <div className="reply-preview mx-4 p-2 bg-gray-100 rounded-lg mb-2">
              <div className="flex items-center justify-between">
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-medium text-gray-600">Réponse à :</p>
                  <p className="text-sm text-gray-800 truncate">{currentReply.text}</p>
                </div>
                <button onClick={() => setCurrentReply(null)} className="text-gray-500 hover:text-gray-700">
                  <X size={16} />
                </button>
              </div>
            </div>
          )}

          {/* Zone de saisie */}
          <div className="p-4 border-t border-white/10 bg-white/5">
            {isRecording && (
              <div className="recording-indicator mb-2 flex items-center gap-2 p-2 bg-red-100 rounded-lg text-red-600">
                <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                <span>Enregistrement... {Math.floor(recordingTime / 60)}:{(recordingTime % 60).toString().padStart(2, '0')}</span>
                <button 
                  onClick={stopRecording}
                  className="ml-auto text-red-500 hover:text-red-600"
                >
                  <MicOff size={16} />
                </button>
              </div>
            )}
            
            <div className="flex items-end gap-2">
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileUpload}
                accept="image/*,video/*,audio/*,.pdf,.doc,.docx"
                className="hidden"
                multiple={false}
              />
              
              <button
                onClick={() => fileInputRef.current?.click()}
                className="p-2 text-white/70 hover:text-purple-400 transition-colors rounded-lg hover:bg-white/10"
                title="Joindre un fichier"
              >
                <Paperclip size={20} />
              </button>
              
              <div className="flex-1 relative">
                <textarea
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Tapez votre message..."
                  className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-xl resize-none focus:outline-none focus:border-purple-400 transition-colors text-white placeholder-white/50 min-h-[40px] max-h-24"
                  rows={1}
                  style={{ 
                    height: 'auto',
                    minHeight: '40px'
                  }}
                  onInput={(e) => {
                    e.target.style.height = 'auto';
                    e.target.style.height = Math.min(e.target.scrollHeight, 96) + 'px';
                  }}
                />
                
                {/* Panel Emoji */}
                {showEmojis && (
                  <div className="emoji-panel absolute bottom-full mb-2 left-0 w-80 bg-white border border-gray-200 rounded-lg shadow-lg p-3 grid grid-cols-8 gap-1 z-10">
                    {Object.entries(emojiCategories).map(([category, emojis]) => (
                      <div key={category} className="col-span-8 mb-2">
                        <h4 className="text-xs font-medium text-gray-500 mb-1 capitalize">{category}</h4>
                        <div className="grid grid-cols-8 gap-1">
                          {emojis.map((emoji, index) => (
                            <button
                              key={index}
                              onClick={() => handleEmojiSelect(emoji)}
                              className="emoji-button w-8 h-8 hover:bg-gray-100 rounded text-lg"
                            >
                              {emoji}
                            </button>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
              
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setShowEmojis(!showEmojis);
                }}
                className="emoji-button p-2 text-white/70 hover:text-purple-400 transition-colors rounded-lg hover:bg-white/10"
                title="Emojis"
              >
                <Smile size={20} />
              </button>
              
              <button
                onClick={isRecording ? stopRecording : startRecording}
                className={`p-2 transition-colors rounded-lg ${
                  isRecording 
                    ? 'text-red-400 bg-red-500/20 animate-pulse' 
                    : 'text-white/70 hover:text-purple-400 hover:bg-white/10'
                }`}
                title={isRecording ? "Arrêter l'enregistrement" : "Enregistrer un message vocal"}
              >
                <Mic size={20} />
              </button>
              
              <button
                onClick={isVideoRecording ? stopVideoRecording : startVideoRecording}
                className={`p-2 transition-colors rounded-lg ${
                  isVideoRecording 
                    ? 'text-red-400 bg-red-500/20 animate-pulse' 
                    : 'text-white/70 hover:text-purple-400 hover:bg-white/10'
                }`}
                title={isVideoRecording ? "Arrêter l'enregistrement vidéo" : "Enregistrer une vidéo"}
              >
                <Camera size={20} />
              </button>
              
              <button
                onClick={inputText.trim() ? sendMessage : undefined}
                className={`p-2 rounded-lg transition-all ${
                  inputText.trim()
                    ? 'text-white bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 shadow-md transform hover:scale-105'
                    : 'text-white/30 cursor-not-allowed'
                }`}
                disabled={!inputText.trim()}
                title="Envoyer le message"
              >
                <Send size={20} />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Menu contextuel */}
      {contextMenu.show && (
        <div
          className="context-menu fixed z-50 bg-white border border-gray-200 rounded-lg shadow-lg overflow-hidden"
          style={{ left: contextMenu.x, top: contextMenu.y }}
        >
          <button
            onClick={() => handleReply(contextMenu.messageId)}
            className="flex items-center gap-2 px-4 py-2 hover:bg-gray-50 w-full text-left"
          >
            <Reply size={16} />
            Répondre
          </button>
          <button
            onClick={() => handleDeleteMessage(contextMenu.messageId)}
            className="flex items-center gap-2 px-4 py-2 hover:bg-gray-50 w-full text-left text-red-600"
          >
            <Trash2 size={16} />
            Supprimer
          </button>
        </div>
      )}
    </div>
  );
};

export default MilixChatbot;