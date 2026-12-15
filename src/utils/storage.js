
const STORAGE_KEY = "campustrack_data";

export const loadState = () => {
  try {
    const savedData = localStorage.getItem(STORAGE_KEY);

    if (!savedData) {
      return undefined;
    }

    return JSON.parse(savedData);
  } catch (error) {
    console.error("Unable to load saved data:", error);
    return undefined;
  }
};

export const saveState = (state) => {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(state)
    );
  } catch (error) {
    console.error("Unable to save application data:", error);
  }
};

export const clearSavedState = () => {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.error("Unable to clear saved data:", error);
  }
};
