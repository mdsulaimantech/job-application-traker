
const applications = [
    {
        id: 1,
        company: "Google",
        position: "Frontend Developer",
        status: "Rejected",
        salary: 60000
    },
    {
        id: 2,
        company: "Microsoft",
        position: "Backend Developer",
        status: "Pending",
        salary: 80000
    },
    {
        id: 3,
        company: "Amazon",
        position: "Full Stack Developer",
        status: "Selected",
        salary: 90000
    },
    {
        id: 4,
        company: "Meta",
        position: "React Developer",
        status: "Pending",
        salary: 70000
    },
    {
        id: 5,
        company: "Netflix",
        position: "Node.js Developer",
        status: "Selected",
        salary: 85000
    }
];
const findApplication = applications.find((app) => {
    return app.id === 3;
});
console.log("Find Application:", findApplication);
const pendingApplications = applications.filter((app) => {
    return app.status === "Pending";
});
console.log("Pending Applications:", pendingApplications);
const totalSalary = applications.reduce((total, app) => {
    return total + app.salary;
}, 0);
console.log("Total Salary:", totalSalary);
const hasSelected = applications.some((app) => {
    return app.status === "Selected";
});
console.log("Has Selected:", hasSelected);
const allSalaryAbove50K = applications.every((app) => {
    return app.salary > 50000;
});
console.log("All Salary Above 50000:", allSalaryAbove50K);
