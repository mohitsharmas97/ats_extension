const checkBtn = document.getElementById("checkBtn");

checkBtn.addEventListener("click", async () => {

    const fileInput = document.getElementById("resumeInput");

    const file = fileInput.files[0];

    if (!file) {
        alert("Please upload resume");
        return;
    }

    document.getElementById("loading")
        .innerText = "Analyzing Resume...";

    chrome.storage.local.get(["jd"], async (data) => {

        const jd = data.jd;

        const formData = new FormData();

        formData.append("resume", file);
        formData.append("jd", jd);

        try {

            const response = await fetch(
                "http://127.0.0.1:5000/analyze",
                {
                    method: "POST",
                    body: formData
                }
            );

            const result = await response.json();

            document.getElementById("loading")
                .innerText = "";

            document.getElementById("score")
                .innerText = `ATS Score: ${result.score}%`;

            const matchedSkills =
                document.getElementById("matchedSkills");

            matchedSkills.innerHTML = "";

            result.matched_skills.forEach(skill => {

                const li = document.createElement("li");

                li.innerText = skill;

                matchedSkills.appendChild(li);
            });

            const missingSkills =
                document.getElementById("missingSkills");

            missingSkills.innerHTML = "";

            result.missing_skills.forEach(skill => {

                const li = document.createElement("li");

                li.innerText = skill;

                missingSkills.appendChild(li);
            });

        }
        catch (error) {
            console.log(error);
            alert("Backend Error");
        }
    });
});