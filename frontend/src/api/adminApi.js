import api from './axios.js'
export const adminApi = {
  getStudents:   (examId)    => api.get(`/api/admin/students?examId=${examId}`),
  getEvents:     (sessionId) => api.get(`/api/admin/student/${sessionId}/events`),
  submitVerdict: (payload)   => api.post('/api/admin/verdict',payload),
  forceSubmit:   (sessionId) => api.post(`/api/admin/force-submit/${sessionId}`),
}
