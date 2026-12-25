import {GoogleOAuthProvider} from '@react-oauth/google';
import { BrowserRouter } from 'react-router-dom';
import { AppRouter } from './router/AppRouter';
import { Provider } from 'react-redux';
import { store } from './store/store';
import { getEnvVariables } from './helpers/getEnvVariables';
import {Toaster} from 'react-hot-toast';

const { VITE_GOOGLE_CLIENT_ID } = getEnvVariables();


export const PortfolioApp = () => {
    return (
        <GoogleOAuthProvider clientId={VITE_GOOGLE_CLIENT_ID}>
            <Provider store={store}>
                <Toaster position="top-right"/>
                    <BrowserRouter>
                        <AppRouter />
                    </BrowserRouter>
            </Provider>
        </GoogleOAuthProvider>
        
    );
};