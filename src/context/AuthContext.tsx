import { createContext, useContext, useState } from "react";

type AuthContextType = {
  IsLoggedIn: boolean;
  username: string | null;
  avatar: string;
  photo: string | null;
  login: (username: string) => void;
  logout: () => void;
  setAvatar: (id: string) => void;
  setPhoto: (dataUrl: string | null) => void;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [IsLoggedIn, setIsLoggedIn] = useState(() => {
    return localStorage.getItem("IsLoggedIn") === "true";
  });

  const [username, setUsername] = useState<string | null>(() => {
    return localStorage.getItem("username");
  });

  const [avatar, setAvatarState] = useState(() => {
    return localStorage.getItem("avatar") ?? "jempol";
  });

  const [photo, setPhotoState] = useState<string | null>(() => {
    return localStorage.getItem("avatarPhoto");
  });

  const login = (username: string) => {
    localStorage.setItem("IsLoggedIn", "true");
    localStorage.setItem("username", username);

    setIsLoggedIn(true);
    setUsername(username);
  };

  const logout = () => {
    localStorage.removeItem("IsLoggedIn");
    localStorage.removeItem("username");

    setIsLoggedIn(false);
    setUsername(null);
  };

  const setAvatar = (id: string) => {
    localStorage.setItem("avatar", id);
    setAvatarState(id);
    setPhoto(null);
  };

  const setPhoto = (dataUrl: string | null) => {
    try {
      if (dataUrl) localStorage.setItem("avatarPhoto", dataUrl);
      else localStorage.removeItem("avatarPhoto");
    } catch {
      // Penyimpanan penuh: foto tetap tampil sampai halaman dimuat ulang.
    }
    setPhotoState(dataUrl);
  };

  return (
    <AuthContext.Provider
      value={{ IsLoggedIn, username, avatar, photo, login, logout, setAvatar, setPhoto }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth harus digunakan di dalam AuthProvider");
  }

  return context;
}
