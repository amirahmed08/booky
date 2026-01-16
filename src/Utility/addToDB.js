import { toast } from "react-toastify";

const getStoredBook = () => {
  const storedBookSTR = localStorage.getItem("readList");
  return storedBookSTR ? JSON.parse(storedBookSTR) : [];
};

const addToStoreDB = (id) => {
  const storedBookData = getStoredBook();

  if (storedBookData.includes(id)) {
    toast.warn("This book is already in your read list.");
  } else {
    storedBookData.push(id);
    localStorage.setItem("readList", JSON.stringify(storedBookData));
    toast.success("Book added to your read list.");
  }
};

// ✅ NEW FUNCTION
export const removeFromReadList = (id) => {
  const storedBookData = getStoredBook();
  const updatedList = storedBookData.filter(bookId => bookId !== id);
  localStorage.setItem("readList", JSON.stringify(updatedList));
};

export { addToStoreDB, getStoredBook };
