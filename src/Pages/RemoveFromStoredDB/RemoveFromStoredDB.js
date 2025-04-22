import { getStoredLawyers } from "../Utilities/addToDB";

const removeFromStoredDB = (id) => {
    const storedLawyersData = getStoredLawyers(); 
    const updatedLawyersData = storedLawyersData.filter(lawyerId => lawyerId !== id);
    const data = JSON.stringify(updatedLawyersData);
    localStorage.setItem("Lawyers", data);
};

export { removeFromStoredDB,  getStoredLawyers};
