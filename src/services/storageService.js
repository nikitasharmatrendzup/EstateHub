export const getLocalItem = (key, fallback = null) => {
  try {
    const raw = window.localStorage.getItem(key)
    if (raw === null) return fallback
    return JSON.parse(raw)
  } catch {
    return fallback
  }
}

export const setLocalItem = (key, value) => {
  try {
    window.localStorage.setItem(key, JSON.stringify(value))
    return true
  } catch {
    return false
  }
}

export const removeLocalItem = (key) => {
  try {
    window.localStorage.removeItem(key)
    return true
  } catch {
    return false
  }
}

export const getSessionItem = (key, fallback = null) => {
  try {
    const raw = window.sessionStorage.getItem(key)
    if (raw === null) return fallback
    return JSON.parse(raw)
  } catch {
    return fallback
  }
}

export const setSessionItem = (key, value) => {
  try {
    window.sessionStorage.setItem(key, JSON.stringify(value))
    return true
  } catch {
    return false
  }
}

export const removeSessionItem = (key) => {
  try {
    window.sessionStorage.removeItem(key)
    return true
  } catch {
    return false
  }
}
