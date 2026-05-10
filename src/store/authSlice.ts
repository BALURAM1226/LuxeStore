import { createSlice } from '@reduxjs/toolkit';

const loadAuthFromStorage = () => {
  try {
    const savedAuth = localStorage.getItem('auth_session');
    const savedUsers = localStorage.getItem('registered_users');
    
    return {
      isAuthenticated: savedAuth ? JSON.parse(savedAuth).isAuthenticated : false,
      user: savedAuth ? JSON.parse(savedAuth).user : null,
      registeredUsers: savedUsers ? JSON.parse(savedUsers) : []
    };
  } catch (e) {
    console.error('Failed to load auth', e);
  }
  return { isAuthenticated: false, user: null, registeredUsers: [] };
};

const initialState: any = loadAuthFromStorage();

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    register: (state, action) => {
      const newUser = action.payload;
      const exists = state.registeredUsers.find((u: any) => u.email === newUser.email);
      if (!exists) {
        state.registeredUsers.push(newUser);
        localStorage.setItem('registered_users', JSON.stringify(state.registeredUsers));
      }
    },
    login: (state, action) => {
      state.isAuthenticated = true;
      state.user = action.payload;
      const savedOrders = localStorage.getItem(`orders_${action.payload.email}`);
      state.user.orders = savedOrders ? JSON.parse(savedOrders) : [];
      
      localStorage.setItem('auth_session', JSON.stringify({
        isAuthenticated: true,
        user: state.user
      }));
    },
    logout: (state) => {
      state.isAuthenticated = false;
      state.user = null;
      localStorage.removeItem('auth_session');
    },
    addOrder: (state, action) => {
      if (state.user) {
        const now = new Date();
        const formattedDate = `${String(now.getDate()).padStart(2, '0')}/${String(now.getMonth() + 1).padStart(2, '0')}/${now.getFullYear()} ${now.toLocaleString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true })}`;
        
        const newOrder = {
          id: `ORD-${Date.now()}`,
          date: formattedDate,
          createdAt: Date.now(),
          status: 'Confirmed',
          ...action.payload
        };
        state.user.orders.unshift(newOrder);
        localStorage.setItem(`orders_${state.user.email}`, JSON.stringify(state.user.orders));
        localStorage.setItem('auth_session', JSON.stringify({
          isAuthenticated: true,
          user: state.user
        }));
      }
    }
  }
});

export const { register, login, logout, addOrder } = authSlice.actions;
export default authSlice.reducer;
