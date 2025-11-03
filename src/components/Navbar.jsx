import React from 'react';
import { Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav>
      <h2>AI Study Assistant</h2>
      <div>
        <Link to="/">Home</Link> |{" "}
        <Link to="/chat">Chat</Link>
      </div>
    </nav>
  );
}
