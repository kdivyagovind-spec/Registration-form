const registrationForm = document.getElementById("registrationForm");
const outputBox = document.getElementById("outputBox");
const outputContent = document.getElementById("outputContent");

registrationForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(registrationForm);
    const course = registrationForm.querySelector("#course option:checked").textContent;
    const startDate = formData.get("startDate");
    const details = [
        ["Name", formData.get("fullname")],
        ["Email", formData.get("email")],
        ["Course", course],
        ["Learning mode", formData.get("mode")],
        ["Preferred start date", startDate]
    ];

    const summary = document.createElement("dl");
    details.forEach(([label, value]) => {
        const term = document.createElement("dt");
        const description = document.createElement("dd");
        term.textContent = label;
        description.textContent = value;
        summary.append(term, description);
    });

    outputContent.replaceChildren(summary);
    outputBox.hidden = false;
    outputBox.scrollIntoView({ behavior: "smooth", block: "start" });
});

registrationForm.addEventListener("reset", () => {
    outputContent.replaceChildren();
    outputBox.hidden = true;
});
