import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.tsx'
import { BrowserRouter } from 'react-router-dom'
// Font in self-hosting (Fontsource, solo latino): importati una volta sola, qui
import './styles/fonts.css'
import './styles/index.css'
import { removeStaticSeoTags } from './lib/staticSeo'

// Da qui in poi titolo e descrizione li mette ogni pagina con il componente Seo (TASK-011)
removeStaticSeoTags()

ReactDOM.createRoot(document.getElementById('root')!).render(
    <React.StrictMode>
        <BrowserRouter>
            <App />
        </BrowserRouter>
    </React.StrictMode>
)
