"use client";

import { createContext, useContext, useState, useEffect, useRef } from "react";
import { useTheme } from "./ThemeContext";
import { Camera, Trash2, ZoomIn, ZoomOut, Move, Check, X } from "lucide-react";

const UserContext = createContext(null);

export function UserProvider({ children }) {
  const { darkMode } = useTheme();
  const [profileImage, setProfileImage] = useState(null);
  const [userName, setUserName] = useState("Alpesh Parmar");
  const [userEmail, setUserEmail] = useState("alpesh.parmar@genesis.ai");
  const [userRole, setUserRole] = useState("BCA Student");
  const [userJoinedDate, setUserJoinedDate] = useState("August 2026");

  // Cropper Modal state
  const [cropSrc, setCropSrc] = useState(null);
  const [isCropperOpen, setIsCropperOpen] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  // Default initial demo chats
  const defaultChats = [
    {
      id: "1",
      title: "Explain Python",
      pinned: false,
      createdAt: "Today",
      messages: [
        { type: "user", text: "Explain Python in simple words", time: "10:30 AM" },
        { type: "ai", text: "Python is a high-level, easy-to-read programming language used for web dev, AI, data science, and automation.", time: "10:30 AM" },
      ],
    },
    {
      id: "2",
      title: "DSA Help",
      pinned: false,
      createdAt: "Yesterday",
      messages: [
        { type: "user", text: "DSA Help with Binary Search Trees", time: "02:15 PM" },
        { type: "ai", text: "A Binary Search Tree (BST) is a node-based binary tree data structure where left child < parent < right child.", time: "02:15 PM" },
      ],
    },
    {
      id: "3",
      title: "Login Page",
      pinned: false,
      createdAt: "3 days ago",
      messages: [
        { type: "user", text: "Create a modern login page using React", time: "05:45 PM" },
        { type: "ai", text: "Here is a sleek Next.js & Tailwind CSS Login Page component with form validation.", time: "05:45 PM" },
      ],
    },
  ];

  const [chats, setChats] = useState([]);
  const [activeChatId, setActiveChatId] = useState(null);
  const [activeAiMode, setActiveAiMode] = useState(null);

  // Load avatar, profile, and chats from localStorage on initial render
  useEffect(() => {
    try {
      const savedAvatar = localStorage.getItem("ai_genesis_user_avatar");
      if (savedAvatar) setProfileImage(savedAvatar);

      const savedName = localStorage.getItem("ai_genesis_user_name");
      if (savedName) setUserName(savedName);

      const savedEmail = localStorage.getItem("ai_genesis_user_email");
      if (savedEmail) setUserEmail(savedEmail);

      const savedRole = localStorage.getItem("ai_genesis_user_role");
      if (savedRole) setUserRole(savedRole);

      const savedJoined = localStorage.getItem("ai_genesis_user_joined");
      if (savedJoined) setUserJoinedDate(savedJoined);

      const savedChats = localStorage.getItem("ai_genesis_chats");
      if (savedChats) {
        setChats(JSON.parse(savedChats));
      } else {
        setChats(defaultChats);
      }

      const savedActiveId = localStorage.getItem("ai_genesis_active_chat_id");
      if (savedActiveId) {
        setActiveChatId(savedActiveId);
      }
    } catch (e) {
      console.error("Failed to load user profile/chats from localStorage:", e);
      setChats(defaultChats);
    }
  }, []);

  // Save chats to localStorage
  const saveChats = (updatedChats, newActiveId = activeChatId) => {
    setChats(updatedChats);
    try {
      localStorage.setItem("ai_genesis_chats", JSON.stringify(updatedChats));
      if (newActiveId) {
        localStorage.setItem("ai_genesis_active_chat_id", newActiveId);
      } else {
        localStorage.removeItem("ai_genesis_active_chat_id");
      }
    } catch (e) {
      console.error("Failed to save chats to localStorage:", e);
    }
  };

  // Helper to generate chat title from first prompt
  const generateTitle = (text) => {
    if (!text) return "New Chat";
    const cleanText = text.trim();
    if (cleanText.length <= 30) return cleanText;
    return cleanText.substring(0, 28) + "...";
  };

  // Start fresh new chat
  const startNewChat = () => {
    setActiveChatId(null);
    setActiveAiMode(null);
    try {
      localStorage.removeItem("ai_genesis_active_chat_id");
    } catch (e) {
      console.error(e);
    }
  };

  // Select existing chat
  const selectChat = (id) => {
    setActiveChatId(id);
    try {
      localStorage.setItem("ai_genesis_active_chat_id", id);
    } catch (e) {
      console.error(e);
    }
  };

  // Add message to active chat (or create new chat if activeChatId is null)
  const addMessageToChat = (userMsg, aiReply) => {
    const existingIndex = chats.findIndex((c) => c.id === activeChatId);

    if (existingIndex !== -1 && activeChatId) {
      // Append to existing active chat
      const updated = chats.map((c) => {
        if (c.id === activeChatId) {
          return {
            ...c,
            updatedAt: "Just now",
            messages: [...c.messages, userMsg, aiReply],
          
          };
        }
        return c;
      });
      saveChats(updated, activeChatId);
    } else {
      // Create new chat automatically from first user message
      const newChatId = Date.now().toString();
      const newTitle = generateTitle(userMsg.text);
      const newChat = {
        id: newChatId,
        title: newTitle,
        pinned: false,
        createdAt: "Just now",
        messages: [userMsg, aiReply],
      };

      const updated = [newChat, ...chats];
      setActiveChatId(newChatId);
      saveChats(updated, newChatId);
    }
  };

  // Delete chat
  const deleteChat = (id) => {
    const updated = chats.filter((c) => c.id !== id);
    let nextActiveId = activeChatId;
    if (activeChatId === id) {
      nextActiveId = updated.length > 0 ? updated[0].id : null;
    }
    setActiveChatId(nextActiveId);
    saveChats(updated, nextActiveId);
  };

  // Rename chat
  const renameChat = (id, newTitle) => {
    if (!newTitle.trim()) return;
    const updated = chats.map((c) =>
      c.id === id ? { ...c, title: newTitle.trim() } : c
    );
    saveChats(updated);
  };

  // Toggle pin chat
  const togglePinChat = (id) => {
    const updated = chats.map((c) =>
      c.id === id ? { ...c, pinned: !c.pinned } : c
    );
    saveChats(updated);
  };

  // Active chat object derivation
  const activeChat = chats.find((c) => c.id === activeChatId) || null;

  // Update full user profile
  const updateUserProfile = ({ name, email, role }) => {
    if (name !== undefined) {
      const trimmedName = name.trim();
      setUserName(trimmedName);
      localStorage.setItem("ai_genesis_user_name", trimmedName);
    }
    if (email !== undefined) {
      const trimmedEmail = email.trim();
      setUserEmail(trimmedEmail);
      localStorage.setItem("ai_genesis_user_email", trimmedEmail);
    }
    if (role !== undefined) {
      const trimmedRole = role.trim();
      setUserRole(trimmedRole);
      localStorage.setItem("ai_genesis_user_role", trimmedRole);
    }
  };

  // Logout user function
  const logoutUser = () => {
    try {
      localStorage.removeItem("ai_genesis_authenticated");
      localStorage.removeItem("ai_genesis_user_session");
      localStorage.removeItem("ai_genesis_user_name");
      localStorage.removeItem("ai_genesis_user_avatar");
      localStorage.removeItem("ai_genesis_user_email");
    } catch (e) {
      console.error(e);
    }
  };

  // Update & persist user name
  const updateUserName = (newName) => {
    updateUserProfile({ name: newName });
  };

  // Derive first name
  const firstName = userName && userName.trim() ? userName.trim().split(" ")[0] : "";

  // Derive welcome message
  const welcomeMessage = firstName ? `👋 Welcome back, ${firstName}!` : "👋 Welcome back!";

  // Derive user initials
  const userInitials = firstName ? firstName.charAt(0).toUpperCase() : "U";

  // Update & persist image
  const updateProfileImage = (dataUrl) => {
    setProfileImage(dataUrl);
    try {
      localStorage.setItem("ai_genesis_user_avatar", dataUrl);
    } catch (e) {
      console.error("Failed to save profile avatar to localStorage:", e);
    }
  };

  // Remove & clear image
  const removeProfileImage = () => {
    setProfileImage(null);
    try {
      localStorage.removeItem("ai_genesis_user_avatar");
    } catch (e) {
      console.error("Failed to remove profile avatar from localStorage:", e);
    }
  };

  // Handle image upload selection
  const handleFileSelect = (file) => {
    setErrorMsg("");
    if (!file) return;

    // Validate type
    const validTypes = ["image/jpeg", "image/jpg", "image/png", "image/webp"];
    if (!validTypes.includes(file.type.toLowerCase())) {
      setErrorMsg("Please select a valid image format (JPG, JPEG, PNG, or WebP).");
      return;
    }

    // Validate size (5MB max)
    if (file.size > 5 * 1024 * 1024) {
      setErrorMsg("Image size exceeds 5MB. Please choose a smaller image.");
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      setCropSrc(e.target.result);
      setIsCropperOpen(true);
    };
    reader.readAsDataURL(file);
  };

  return (
    <UserContext.Provider
      value={{
        userName,
        updateUserName,
        userEmail,
        userRole,
        userJoinedDate,
        updateUserProfile,
        logoutUser,
        chats,
        activeChatId,
        activeChat,
        startNewChat,
        selectChat,
        addMessageToChat,
        deleteChat,
        renameChat,
        activeAiMode,
        setActiveAiMode,
        firstName,
        welcomeMessage,
        userInitials,
        profileImage,
        updateProfileImage,
        removeProfileImage,
        handleFileSelect,
        errorMsg,
        setErrorMsg,
      }}
    >
      {children}

      {/* Image Cropper Modal */}
      {isCropperOpen && cropSrc && (
        <ImageCropperModal
          src={cropSrc}
          darkMode={darkMode}
          onCancel={() => {
            setIsCropperOpen(false);
            setCropSrc(null);
          }}
          onSave={(croppedDataUrl) => {
            updateProfileImage(croppedDataUrl);
            setIsCropperOpen(false);
            setCropSrc(null);
          }}
        />
      )}
    </UserContext.Provider>
  );
}

export function useUser() {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error("useUser must be used inside UserProvider");
  }
  return context;
}

/* Interactive Circular Image Cropper Modal */
function ImageCropperModal({ src, darkMode, onSave, onCancel }) {
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });

  const imageRef = useRef(null);

  const handleMouseDown = (e) => {
    setIsDragging(true);
    setDragStart({ x: e.clientX - pan.x, y: e.clientY - pan.y });
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    setPan({
      x: e.clientX - dragStart.x,
      y: e.clientY - dragStart.y,
    });
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleWheel = (e) => {
    e.preventDefault();
    const delta = e.deltaY * -0.002;
    setZoom((prev) => Math.min(Math.max(1, prev + delta), 3));
  };

  const handleCropSave = () => {
    const canvas = document.createElement("canvas");
    const cropSize = 300;
    canvas.width = cropSize;
    canvas.height = cropSize;
    const ctx = canvas.getContext("2d");

    if (!ctx || !imageRef.current) return;

    // Clear canvas
    ctx.clearRect(0, 0, cropSize, cropSize);

    // Create circular clipping path
    ctx.beginPath();
    ctx.arc(cropSize / 2, cropSize / 2, cropSize / 2, 0, Math.PI * 2);
    ctx.clip();

    const img = imageRef.current;
    const containerSize = 256; // 256px preview box
    const scale = zoom;

    // Calculate dimensions
    const drawWidth = img.naturalWidth * scale;
    const drawHeight = img.naturalHeight * scale;

    // Scale ratio between canvas size (300px) and preview container (256px)
    const ratio = cropSize / containerSize;

    const centerX = cropSize / 2 + pan.x * ratio;
    const centerY = cropSize / 2 + pan.y * ratio;

    // Calculate aspect ratio aspect scale
    const imgAspect = img.naturalWidth / img.naturalHeight;
    let finalWidth = cropSize * scale;
    let finalHeight = cropSize * scale;

    if (imgAspect > 1) {
      finalWidth = cropSize * scale * imgAspect;
    } else {
      finalHeight = (cropSize * scale) / imgAspect;
    }

    ctx.drawImage(
      img,
      centerX - finalWidth / 2,
      centerY - finalHeight / 2,
      finalWidth,
      finalHeight
    );

    const croppedBase64 = canvas.toDataURL("image/webp", 0.92);
    onSave(croppedBase64);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-message-in">
      <div
        className={`w-full max-w-md overflow-hidden rounded-3xl border p-6 shadow-2xl transition-all ${
          darkMode
            ? "border-slate-800 bg-[#121826] text-white"
            : "border-gray-200 bg-white text-gray-900"
        }`}
      >
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold">Crop Profile Picture</h2>
          <button
            onClick={onCancel}
            className="rounded-full p-1.5 transition hover:bg-gray-200 dark:hover:bg-slate-800"
          >
            <X size={18} />
          </button>
        </div>

        <p className="text-xs text-gray-400 mb-4">
          Drag to reposition and use the slider to zoom into a perfect circle.
        </p>

        {/* Circular Crop Preview Area */}
        <div className="flex justify-center py-2">
          <div
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
            onWheel={handleWheel}
            className="relative h-64 w-64 overflow-hidden rounded-full border-4 border-violet-500/50 shadow-inner cursor-grab active:cursor-grabbing bg-black/20 select-none flex items-center justify-center"
          >
            <img
              ref={imageRef}
              src={src}
              alt="Crop target"
              draggable={false}
              style={{
                transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
                transition: isDragging ? "none" : "transform 0.1s ease-out",
                maxHeight: "100%",
                maxWidth: "100%",
                objectFit: "cover",
              }}
              className="pointer-events-none select-none"
            />
          </div>
        </div>

        {/* Zoom Slider Controls */}
        <div className="mt-6 flex items-center gap-3 px-2">
          <ZoomOut size={16} className="text-gray-400 shrink-0" />
          <input
            type="range"
            min="1"
            max="3"
            step="0.05"
            value={zoom}
            onChange={(e) => setZoom(parseFloat(e.target.value))}
            className="flex-1 accent-violet-600 h-1.5 rounded-lg bg-gray-200 dark:bg-slate-800 cursor-pointer"
          />
          <ZoomIn size={16} className="text-gray-400 shrink-0" />
        </div>

        {/* Modal Buttons */}
        <div className="mt-6 flex items-center justify-end gap-3 border-t border-gray-100 dark:border-slate-800/60 pt-4">
          <button
            onClick={onCancel}
            className={`rounded-xl px-4 py-2.5 text-xs font-semibold transition ${
              darkMode
                ? "bg-slate-800 text-gray-300 hover:bg-slate-700 hover:text-white"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            Cancel
          </button>
          <button
            onClick={handleCropSave}
            className="flex items-center gap-1.5 rounded-xl bg-violet-600 px-5 py-2.5 text-xs font-bold text-white shadow-md transition hover:bg-violet-700 active:scale-95 cursor-pointer"
          >
            <Check size={15} />
            <span>Save Photo</span>
          </button>
        </div>
      </div>
    </div>
  );
}
