export default {
  content: ['./index.html','./src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: { blue:'#2563eb', purple:'#7c3aed' },
        surface: { DEFAULT:'#f8f7f4', 2:'#f0ede8' },
        border:  { DEFAULT:'#e5e2dc', 2:'#d0cdc6' },
        ink:     { DEFAULT:'#1a1917', 2:'#6b6860', 3:'#9c9a92' },
      }
    }
  },
  plugins: []
}
