export const setToLocalStorage = (key, value) => {
  try {
    if (value === null || value === undefined) {
      localStorage.removeItem(key);
    } else {
      return localStorage.setItem(key, JSON.stringify(value));
    }
  } catch (error) {
    console.warn("Could not save to local storage", error);
  }
};

export const getFromLocalStorage = (key, fallBack = null) => {
  try {
    const isInLocalStorage = localStorage.getItem(key);
    return isInLocalStorage ? JSON.parse(isInLocalStorage) : fallBack;
  } catch (error) {
    console.warn("Could get from  local storage", error);
  }
};
