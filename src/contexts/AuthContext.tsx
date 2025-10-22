import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';

interface User {
  id: string;
  full_name: string;
  email: string;
  phone_number?: string;
  avatar_url?: string;
  role: 'admin' | 'user';
  credits: number;
  is_banned: boolean;
  created_at: string;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isAdmin: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  signup: (name: string, email: string, password: string) => Promise<void>;
  logout: () => void;
  updateUser: (updates: Partial<User>) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Mock users database
const MOCK_USERS: User[] = [
  {
    id: '1',
    full_name: 'Admin User',
    email: 'admin@sogrupos.com',
    role: 'admin',
    credits: 1000,
    is_banned: false,
    created_at: new Date().toISOString(),
  },
  {
    id: '2',
    full_name: 'João Silva',
    email: 'joao@email.com',
    role: 'user',
    credits: 50,
    is_banned: false,
    created_at: new Date().toISOString(),
  },
];

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    // Check for stored session
    const storedUser = localStorage.getItem('mock_user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string, password: string) => {
    // Mock validation
    if (!email || !password) {
      throw new Error('Email e senha são obrigatórios');
    }

    // Find user (password is ignored in mock)
    const foundUser = MOCK_USERS.find(u => u.email === email);
    
    if (!foundUser) {
      throw new Error('Usuário não encontrado');
    }

    if (foundUser.is_banned) {
      throw new Error('Usuário banido');
    }

    localStorage.setItem('mock_user', JSON.stringify(foundUser));
    setUser(foundUser);
    toast.success('Login realizado com sucesso!');
    navigate('/dashboard');
  };

  const signup = async (name: string, email: string, password: string) => {
    // Mock validation
    if (!name || !email || !password) {
      throw new Error('Todos os campos são obrigatórios');
    }

    // Check if user exists
    if (MOCK_USERS.find(u => u.email === email)) {
      throw new Error('Email já cadastrado');
    }

    // Create new user
    const newUser: User = {
      id: String(MOCK_USERS.length + 1),
      full_name: name,
      email,
      role: 'user',
      credits: 0,
      is_banned: false,
      created_at: new Date().toISOString(),
    };

    MOCK_USERS.push(newUser);
    localStorage.setItem('mock_user', JSON.stringify(newUser));
    setUser(newUser);
    toast.success('Cadastro realizado com sucesso!');
    navigate('/dashboard');
  };

  const logout = () => {
    localStorage.removeItem('mock_user');
    setUser(null);
    toast.success('Logout realizado com sucesso!');
    navigate('/');
  };

  const updateUser = (updates: Partial<User>) => {
    if (user) {
      const updatedUser = { ...user, ...updates };
      setUser(updatedUser);
      localStorage.setItem('mock_user', JSON.stringify(updatedUser));
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        isAdmin: user?.role === 'admin',
        isLoading,
        login,
        signup,
        logout,
        updateUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
