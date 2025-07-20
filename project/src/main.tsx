import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { PostHogProvider } from 'posthog-js/react';
import App from './App.tsx';
import './index.css';

const options = {
 api_host: 'https://us.i.posthog.com',
 capture_pageview: true,
 capture_exceptions: true,
 debug: true, // or false if you don't want debug mode
};

createRoot(document.getElementById('root')!).render(
 <StrictMode>
   <PostHogProvider
     apiKey="phc_dx0A9L35Y3KCyrHtOekXKNhBbON7QfxyppLaUhNsJfb"
     options={options}
   >
     <App />
   </PostHogProvider>
 </StrictMode>
);