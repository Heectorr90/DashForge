export const useStorage = () => {
  const save = (data) => {
    localStorage.setItem("dashforge", JSON.stringify(data));
  };

  const load = () => {
    const data = localStorage.getItem("dashforge");
    return data ? JSON.parse(data) : [];
  };

  return { save, load };
};
