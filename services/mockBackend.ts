import { ClientData, UserSession } from '../types';

const STORAGE_KEYS = {
  SESSION: 'damasko_session',
  CLIENTS: 'damasko_clients'
};

const INITIAL_CLIENTS: ClientData[] = [
  { id: 1, name: 'Mode Store', plan: 'Pacote 2', status: 'Ativo', contact: 'Ana Souza' },
  { id: 2, name: 'Tech Solutions', plan: 'Pacote 3', status: 'Ativo', contact: 'Carlos' },
  { id: 3, name: 'Clínica Bem Estar', plan: 'Pacote 1', status: 'Pendente', contact: 'Juliana' },
  { id: 4, name: 'Advocacia Silva', plan: 'Onboarding', status: 'Novo', contact: 'Dr. Mario' },
];

export const mockBackend = {
  login: (username: string, password: string): Promise<UserSession> => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (username === 'admin' && password === 'damasko123') {
          const session: UserSession = { username, role: 'admin', name: 'Thiago & Sarah' };
          localStorage.setItem(STORAGE_KEYS.SESSION, JSON.stringify(session));
          resolve(session);
        } else {
          reject(new Error('Credenciais administrativas incorretas.'));
        }
      }, 600);
    });
  },

  logout: () => {
    localStorage.removeItem(STORAGE_KEYS.SESSION);
  },

  getSession: (): UserSession | null => {
    const sessionStr = localStorage.getItem(STORAGE_KEYS.SESSION);
    return sessionStr ? JSON.parse(sessionStr) : null;
  },

  getClients: (): Promise<ClientData[]> => {
    return new Promise((resolve) => {
      const stored = localStorage.getItem(STORAGE_KEYS.CLIENTS);
      if (!stored) {
        localStorage.setItem(STORAGE_KEYS.CLIENTS, JSON.stringify(INITIAL_CLIENTS));
        resolve(INITIAL_CLIENTS);
      } else {
        resolve(JSON.parse(stored));
      }
    });
  },

  addClient: (client: Omit<ClientData, 'id'>): Promise<ClientData> => {
    return new Promise((resolve) => {
      const stored = localStorage.getItem(STORAGE_KEYS.CLIENTS);
      const clients: ClientData[] = stored ? JSON.parse(stored) : INITIAL_CLIENTS;
      const newClient = { ...client, id: Date.now() };
      const updatedClients = [newClient, ...clients];
      localStorage.setItem(STORAGE_KEYS.CLIENTS, JSON.stringify(updatedClients));
      resolve(newClient);
    });
  }
};