const API_BASE = (import.meta.env.VITE_API_BASE_URL || '').trim().replace(/\/$/, '');

async function postJson(path, payload) {
  const response = await fetch(`${API_BASE}${path}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });

  let data = null;
  try {
    data = await response.json();
  } catch {
    data = null;
  }

  if (!response.ok || !data?.success) {
    const errorMessage =
      data?.message ||
      (Array.isArray(data?.errors) && data.errors[0]) ||
      `Request failed (${response.status})`;
    throw new Error(errorMessage);
  }

  return data;
}

export function submitContactMessage(payload) {
  return postJson('/api/contact', payload);
}

export function submitJoinEnquiry(payload) {
  return postJson('/api/join', payload);
}

export async function checkBackendHealth() {
  const response = await fetch(`${API_BASE}/api/health`);
  return response.json();
}

export async function fetchContactMessages() {
  const response = await fetch(`${API_BASE}/api/contact`);
  const data = await response.json();
  if (!response.ok || !data?.success) {
    throw new Error(data?.message || 'Failed to load contact messages');
  }
  return data.items || [];
}

export async function deleteContactMessage(id) {
  const response = await fetch(`${API_BASE}/api/contact/${id}`, { method: 'DELETE' });
  const data = await response.json();
  if (!response.ok || !data?.success) {
    throw new Error(data?.message || 'Failed to delete contact message');
  }
  return data;
}

export async function fetchJoinEnquiries() {
  const response = await fetch(`${API_BASE}/api/join`);
  const data = await response.json();
  if (!response.ok || !data?.success) {
    throw new Error(data?.message || 'Failed to load join enquiries');
  }
  return data.items || [];
}

export async function deleteJoinEnquiry(id) {
  const response = await fetch(`${API_BASE}/api/join/${id}`, { method: 'DELETE' });
  const data = await response.json();
  if (!response.ok || !data?.success) {
    throw new Error(data?.message || 'Failed to delete enquiry');
  }
  return data;
}

export async function saveChatLog(payload) {
  return postJson('/api/chat', payload);
}

export async function fetchChatLogs() {
  const response = await fetch(`${API_BASE}/api/chat`);
  const data = await response.json();
  if (!response.ok || !data?.success) {
    throw new Error(data?.message || 'Failed to load chat logs');
  }
  return data.items || [];
}

export async function deleteChatLog(id) {
  const response = await fetch(`${API_BASE}/api/chat/${id}`, { method: 'DELETE' });
  const data = await response.json();
  if (!response.ok || !data?.success) {
    throw new Error(data?.message || 'Failed to delete chat log');
  }
  return data;
}
