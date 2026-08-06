import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Skills } from './Skills'

export default function Router() {
    return (
        <>
            <BrowserRouter>
                <Routes>
                    <Route path="/" element={<App />} />
                    <Route path="/skills" Component={Skills} />
                </Routes>
            </BrowserRouter>
        </>
    )
}


