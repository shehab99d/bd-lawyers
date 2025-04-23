const getStoredLawyers = () => {
    const storedLawyerSTR = localStorage.getItem("Lawyers");
    if (storedLawyerSTR) {
        return JSON.parse(storedLawyerSTR);
    } else {
        return [];
    }
};

const addToStoredDB = (id) => {
    const storedLawyersData = getStoredLawyers();
    if (!storedLawyersData.includes(id)) {
        storedLawyersData.push(id);
        localStorage.setItem("Lawyers", JSON.stringify(storedLawyersData));
    } else {
        // alert("This Data Is Already Existed");
        alert("this item is already existe")
    }
};

const removeFromStoredDB = (id) => {
    const storedLawyersData = getStoredLawyers();
    const updatedLawyers = storedLawyersData.filter(lawyerId => parseInt(lawyerId) !== parseInt(id));
    console.log("After remove:", updatedLawyers);
    localStorage.setItem("Lawyers", JSON.stringify(updatedLawyers));
};



export { getStoredLawyers, addToStoredDB, removeFromStoredDB };
