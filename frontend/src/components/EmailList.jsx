import React from 'react';

/**
 * Renders a single email item.
 */
function EmailItem({ email }) {
  return (
    <div className="email-item">
      <h4>{email.subject}</h4>
      <p>From: {email.from}</p>
      {email.aiCategory && <span className="ai-tag">{email.aiCategory}</span>}
    </div>
  );
}

function EmailList({ emails }) {
  if (emails.length === 0) {
    return <p>No emails found.</p>;
  }

  return (
    <div className="email-list">
      {emails.map((email) => (
        <EmailItem key={email.id} email={email} />
      ))}
    </div>
  );
}

export default EmailList;