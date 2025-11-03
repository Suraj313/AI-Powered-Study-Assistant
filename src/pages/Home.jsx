import React from 'react';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div>
      <h1>Welcome to AI-Powered Study Assistant</h1>
      <p>Your personal AI tutor for study help, summaries, and explanations.</p>
      <Link to="/chat">Start Chatting</Link>
    </div>
  );
}
