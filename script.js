const form = document.getElementById("leadForm");
const leadList = document.getElementById("leadList");

// Load saved leads when page loads
document.addEventListener("DOMContentLoaded", loadLeads);

form.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const status = document.getElementById("status").value;

    const lead = { name, email, status };

    saveLead(lead);
    displayLead(lead);

    form.reset();
});

function saveLead(lead) {
    let leads = JSON.parse(localStorage.getItem("leads")) || [];
    leads.push(lead);
    localStorage.setItem("leads", JSON.stringify(leads));
}

function loadLeads() {
    let leads = JSON.parse(localStorage.getItem("leads")) || [];
    leads.forEach(displayLead);
}

function displayLead(lead) {
    const li = document.createElement("li");
    li.innerHTML = `
        ${lead.name} - ${lead.email} - ${lead.status}
        <button onclick="deleteLead(this)">Delete</button>
    `;
    leadList.appendChild(li);
}

function deleteLead(button) {
    const li = button.parentElement;
    const text = li.firstChild.textContent.trim();

    let leads = JSON.parse(localStorage.getItem("leads")) || [];
    leads = leads.filter(l => 
        `${l.name} - ${l.email} - ${l.status}` !== text
    );

    localStorage.setItem("leads", JSON.stringify(leads));
    li.remove();
}