import React from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import Home from './pages/Home.jsx';
import ChatResponse from './pages/ChatResponse.jsx';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/chat" element={<ChatResponse />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
