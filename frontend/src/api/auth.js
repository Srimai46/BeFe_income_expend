import axios from './client';


export async function register(payload) {
  const res = await axios.post('/auth/register', payload);
  return res.data;
}

export async function login(payload) {
  const res = await axios.post('/auth/login', payload);
  return res.data;
}
