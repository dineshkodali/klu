export const uid = () =>
  Date.now().toString(36) + Math.random().toString(36).slice(2, 5)

export const isOverdue = (dateStr) => {
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  return new Date(dateStr + 'T00:00:00') < today
}

export const fmtDate = (dateStr) =>
  new Date(dateStr + 'T00:00:00').toLocaleDateString('en-GB', {
    day: 'numeric', month: 'short', year: 'numeric',
  })

export const daysRelative = (dateStr) => {
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const due  = new Date(dateStr + 'T00:00:00')
  const diff = Math.round((due - today) / 86_400_000)
  if (diff === 0)  return 'Due today!'
  if (diff === 1)  return 'Due tomorrow'
  if (diff === -1) return '1 day overdue'
  if (diff < 0)   return `${Math.abs(diff)} days overdue`
  return `${diff} days left`
}

const LS_KEY = 'klu_homework_data'
const USER_KEY = 'klu_session_user'
const USER_DB_KEY = 'klu_user_registry'
const SUBMISSION_KEY = 'klu_work_submissions'

const INITIAL_USERS = [
  { 
    email: 'staff@klu.ac.in', 
    password: 'pass123', 
    name: 'KLU Faculty', 
    role: 'teacher',
    avatar: '👨‍🏫'
  },
  { 
    email: 'student@klu.ac.in', 
    password: 'pass123', 
    name: 'KLU Student', 
    role: 'student',
    avatar: '🎓'
  }
]

export const initializeDB = () => {
    const existingUsers = JSON.parse(localStorage.getItem(USER_DB_KEY)) || [];
    const mergedUsers = [...existingUsers];
    INITIAL_USERS.forEach(defUser => {
        if (!mergedUsers.find(u => u.email === defUser.email)) {
            mergedUsers.push(defUser);
        }
    });
    localStorage.setItem(USER_DB_KEY, JSON.stringify(mergedUsers));

    if (!localStorage.getItem(LS_KEY)) {
        localStorage.setItem(LS_KEY, JSON.stringify([
            { id: 'm1', title: 'Advanced Calculus', subject: 'Mathematics', dueDate: '2025-06-15', completed: false },
            { id: 'p1', title: 'Quantum Mechanics', subject: 'Physics', dueDate: '2025-06-18', completed: false }
        ]));
    }
}

export const getCurrentUser = () => {
  try { return JSON.parse(localStorage.getItem(USER_KEY)) || null }
  catch { return null }
}
export const setCurrentUser = (user) =>
  localStorage.setItem(USER_KEY, JSON.stringify(user))
export const logoutUser = () =>
  localStorage.removeItem(USER_KEY)

export const loadUsers = () => {
    try { 
        const users = JSON.parse(localStorage.getItem(USER_DB_KEY));
        if (!users || users.length === 0) return INITIAL_USERS;
        return users;
    } catch { return INITIAL_USERS; }
}
export const saveUser = (user) => {
    const users = loadUsers()
    const newUser = { ...user, id: uid() }
    const next = [...users, newUser]
    localStorage.setItem(USER_DB_KEY, JSON.stringify(next))
    return newUser;
}

export const loadData = () => {
  try { return JSON.parse(localStorage.getItem(LS_KEY)) || [] }
  catch { return [] }
}
export const saveData = (data) =>
  localStorage.setItem(LS_KEY, JSON.stringify(data))

export const loadSubmissions = () => {
  try { return JSON.parse(localStorage.getItem(SUBMISSION_KEY)) || [] }
  catch { return [] }
}
export const saveSubmission = (submission) => {
  const subs = loadSubmissions()
  const next = [...subs, { ...submission, id: uid(), createdAt: new Date().toISOString() }]
  localStorage.setItem(SUBMISSION_KEY, JSON.stringify(next))
}
export const updateSubmission = (id, updates) => {
  const subs = loadSubmissions()
  const next = subs.map(s => s.id === id ? { ...s, ...updates } : s)
  localStorage.setItem(SUBMISSION_KEY, JSON.stringify(next))
}
