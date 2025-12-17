import axios from 'axios'

const base = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

const api = axios.create({ baseURL: base })

// attach token automatically
api.interceptors.request.use(cfg => {
	const token = localStorage.getItem('token')
	if (token) cfg.headers = { ...(cfg.headers || {}), Authorization: `Bearer ${token}` }
	return cfg
})

export default api
