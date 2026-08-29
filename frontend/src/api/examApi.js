import api from './axios.js'
export const examApi = {
  listExams:  ()                   => api.get('/api/exam/list'),
  startExam:  (examId)             => api.post(`/api/exam/${examId}/start`),
  submit:     (examId,payload)     => api.post(`/api/exam/${examId}/submit`,payload),
  getResult:  (sessionId)          => api.get(`/api/result/${sessionId}`),
  saveFace:   (sessionId,snap)     => api.post('/api/exam/save-face',{sessionId,snapshotB64:snap}),
}
export const proctoringApi = {
  logEvent: (sessionId,eventType,detail='') => api.post('/api/proctor/event',{sessionId,eventType,detail}).catch(()=>{}),
}
