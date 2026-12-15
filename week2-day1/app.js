
const applicants = [
    {
        name: "Aishwarya",
        position: "Full Stack Developer",
        status: "Screening"
    },
    {
        name: "Rahul",
        position: "Frontend Developer",
        status: "Technical Round 1"
    },
    {
        name: "Priya",
        position: "Backend Developer",
        status: "HR Round"
    }
];

function displayApplicants() {
    const list = document.getElementById("applicantList");

    list.innerHTML = "";

    applicants.forEach((applicant) => {
        list.innerHTML += `
            <tr>
                <td>${applicant.name}</td>
                <td>${applicant.position}</td>
                <td>${applicant.status}</td>
            </tr>
        `;
    });
}

function updateApplicantStatus() {
    const name = document.getElementById("applicant").value;
    const status = document.getElementById("status").value;

    const applicant = applicants.find((item) => item.name === name);

    if (applicant) {
        applicant.status = status;

        document.getElementById("message").textContent =
            `${name}'s status updated to ${status}`;

        displayApplicants();
    }
}

displayApplicants();
