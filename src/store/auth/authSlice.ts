// El slice ded autenticacion de typeScript

import {createSlice, type PayloadAction} from '@reduxjs/toolkit';

import type {AuthStatus, AuthUser} from '../../types';

interface AuthState {  
    status: AuthStatus;
    user: AuthUser | null;
    errorMessage: string | null;
}

    
const initialState: AuthState = {
    status: 'checking',
    user: null,
    errorMessage: null,
};

export const authSlice  = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        onChecking: (state) =>{
            state.status = 'checking';
            state.user = null;
            state.errorMessage = null;
        },
        onLogin: (state, action: PayloadAction<AuthUser>) =>{
            state.status = 'authenticated';
            state.user = action.payload;
            state.errorMessage = null;
        },
        onLogout: (state, action: PayloadAction<string | undefined>) =>{
            state.status = 'not-authenticated';
            state.user = null;
            state.errorMessage = action.payload ?? null;
        },
        clearErrorMessage: (state) =>{
            state.errorMessage = null;
        },
    },
});


export const {onChecking, onLogin, onLogout, clearErrorMessage} = authSlice.actions;
export default authSlice.reducer;