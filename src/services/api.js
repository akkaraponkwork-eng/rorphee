const API_BASE = import.meta.env.VITE_API_URL || '/api/v1'

async function request(endpoint, options = {}) {
  const url = `${API_BASE}${endpoint}`
  const config = {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  }

  const response = await fetch(url, config)

  if (!response.ok) {
    const error = await response.json().catch(() => ({ detail: 'Network error' }))
    throw new Error(error.detail || `HTTP ${response.status}`)
  }

  return response.json()
}

export const api = {
  // Onboarding
  createProfile: (data) =>
    request('/onboarding', {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  // Dashboard
  getDashboard: (partnerId) =>
    request(`/dashboard/${partnerId}`),

  // Diary
  getDiary: (userId) =>
    request(`/diary/${userId}`),

  // Health check
  health: () =>
    request('/health'),
}
