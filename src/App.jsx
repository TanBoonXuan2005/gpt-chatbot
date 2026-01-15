import React, { useState } from 'react'
import axios from 'axios'
import './App.css'

function App() {
  const [prompt, setPrompt] = useState('');
  const [message, setMessages] = useState([]);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    const userMessage = {text: prompt, sender: 'user'};
    setMessages([...message, userMessage]);
    
    try {
      const res = await axios.post('http://localhost:3000/api/generate', { prompt })
      const data = res.data;
      if (data.reply) {
        const aiMessage = {text: data.reply, sender: 'ai'}
        setMessages([...message, userMessage, aiMessage]);
        setPrompt('');
      } else {
        throw new Error('Unexpected response format from server');
      }
    } catch (err) {
      setError(err.response?.data?.error || err.message);
    }
  };

  return (
    <div className="Container">
      <div className='row col-lg-12 text-center'>
        <div className='header-container'>
          <h1 className='text-center my-4'>Sigmund</h1>
          <p>The Sigma School chatbot</p>
        </div>
      </div>
      {message.map((msg, index) => (
          <div key={index} className={`message-bubble ${msg.sender}`}>
            {msg.text}
          </div>
        ))}
      <div className='row col-lg-12'>
        <form onSubmit={handleSubmit} className="form-container">
          <input
            type="text"
            className="form-control"
            placeholder="Type your message ..."
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
          />
          <button type="submit" className="btn btn-primary">
            Send
          </button>
        </form>
        {error && <div className="mt-4 alert alert-danger">{error}</div>}
      </div>
    </div>
  )
}

export default App
