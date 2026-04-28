import React, { createContext, useContext, useReducer, useEffect, useCallback } from 'react';
import { STORAGE_KEYS } from '../utils/constants';
import apiClient from '../services/api/apiClient';

const initialState = {
  user: null,
  token: null,
  isAuthenticated: false,
  isLoading: true,
  error: null,
};

const ActionTypes = {
  AUTH_START: 'AUTH_START',
  AUTH_SUCCESS: 'AUTH_SUCCESS',
  AUTH_FAILURE: 'AUTH_FAILURE',
  LOGOUT: 'LOGOUT',
  SET_LOADING: 'SET_LOADING',
  CLEAR_ERROR: 'CLEAR_ERROR',
  UPDATE_USER: 'UPDATE_USER',
};

const authReducer = (state, action) => {
  switch (action.type) {
    case ActionTypes.AUTH_START:
      return { ...state, isLoading: true, error: null };
    
    case ActionTypes.AUTH_SUCCESS:
      return {
        ...state,
        user: action.payload.user,
        token: action.payload.token,
        isAuthenticated: true,
        isLoading: false,
        error: null,
      };
    
    case ActionTypes.AUTH_FAILURE:
      return {
        ...state,
        user: null,
        token: null,
        isAuthenticated: false,
        isLoading: false,
        error: action.payload,
      };
    
    case ActionTypes.LOGOUT:
      return { ...initialState, isLoading: false };
    
    case ActionTypes.SET_LOADING:
      return { ...state, isLoading: action.payload };
    
    case ActionTypes.CLEAR_ERROR:
      return { ...state, error: null };
    
    case ActionTypes.UPDATE_USER:
      return {
        ...state,
        user: { ...state.user, ...action.payload },
      };
    
    default:
      return state;
  }
};

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [state, dispatch] = useReducer(authReducer, initialState);

  /**
   * 🛡️ Persistence Logic: Initialize from LocalStorage
   */
  const initializeAuth = useCallback(async () => {
    const token = localStorage.getItem(STORAGE_KEYS.TOKEN);
    const userData = localStorage.getItem(STORAGE_KEYS.USER);

    if (token && userData) {
      try {
        const user = JSON.parse(userData);
        // Sync the apiClient immediately so refresh works
        apiClient.setToken(token); 
        
        dispatch({
          type: ActionTypes.AUTH_SUCCESS,
          payload: { user, token },
        });

        // Optional: Verify token with backend
        // const res = await apiClient.get('/auth/me');
        // if (!res.success) throw new Error("Session Expired");

      } catch (error) {
        console.error('Neural Link: Session corrupted or expired');
        localStorage.removeItem(STORAGE_KEYS.TOKEN);
        localStorage.removeItem(STORAGE_KEYS.USER);
        apiClient.setToken(null);
      }
    }
    
    dispatch({ type: ActionTypes.SET_LOADING, payload: false });
  }, []);

  useEffect(() => {
    initializeAuth();
  }, [initializeAuth]);

  /**
   * 🚀 Authentication Actions
   */
  const login = async (credentials) => {
    dispatch({ type: ActionTypes.AUTH_START });
    try {
      // Swapped fetch for apiClient
      const response = await apiClient.post('/auth/login', credentials);
      
      if (response.success) {
        const { token, user } = response;
        
        localStorage.setItem(STORAGE_KEYS.TOKEN, token);
        localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
        
        apiClient.setToken(token); // Update global headers
        
        dispatch({
          type: ActionTypes.AUTH_SUCCESS,
          payload: { user, token },
        });
        return response;
      } else {
        throw new Error(response.message || 'Authentication Failed');
      }
    } catch (error) {
      dispatch({
        type: ActionTypes.AUTH_FAILURE,
        payload: error.message || 'Neural Link Error',
      });
      throw error;
    }
  };

  const register = async (userData) => {
    dispatch({ type: ActionTypes.AUTH_START });
    try {
      const response = await apiClient.post('/auth/register', userData);
      if (response.success) {
        dispatch({ type: ActionTypes.SET_LOADING, payload: false });
        return response;
      } else {
        throw new Error(response.message || 'Node Initialization Failed');
      }
    } catch (error) {
      dispatch({ type: ActionTypes.AUTH_FAILURE, payload: error.message });
      throw error;
    }
  };

  const logout = () => {
    localStorage.removeItem(STORAGE_KEYS.TOKEN);
    localStorage.removeItem(STORAGE_KEYS.USER);
    apiClient.setToken(null); // Clear global headers
    dispatch({ type: ActionTypes.LOGOUT });
  };

  const clearError = () => dispatch({ type: ActionTypes.CLEAR_ERROR });

  const updateUser = (userData) => {
    dispatch({ type: ActionTypes.UPDATE_USER, payload: userData });
    
    const currentUser = JSON.parse(localStorage.getItem(STORAGE_KEYS.USER) || '{}');
    const updatedUser = { ...currentUser, ...userData };
    localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(updatedUser));
  };

  const value = {
    ...state,
    login,
    register,
    logout,
    clearError,
    updateUser,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export default AuthContext;