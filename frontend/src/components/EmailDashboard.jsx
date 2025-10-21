import React, { useState, useEffect, useCallback } from 'react';
import SearchBar from './SearchBar'; 
import EmailList from './EmailList';   
const API_URL = 'http://localhost:3001/api';
function EmailDashboard() {
  const [emails, setEmails] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  
  const fetchEmails = useCallback(async (query = '') => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(`${API_URL}/emails/search?q=${query}`);
      if (!response.ok) {
        throw new Error('Network response was not ok');
      }
      const data = await response.json();
      setEmails(data.emails || []);
    } catch (err) {
      setError(err.message);
      setEmails([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchEmails();
  }, [fetchEmails]);

  return (
    <div>
      <h2>Email Inbox</h2>
      <SearchBar onSearch={fetchEmails} />

      {loading && <p>Loading emails...</p>}
      {error && <p style={{ color: 'red' }}>Error: {error}</p>}
      
      {!loading && !error && <EmailList emails={emails} />}
    </div>
  );
}

export default EmailDashboard;