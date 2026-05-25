function extractJobDescription() {

    let jd = "";

    // LinkedIn
    const linkedinJD = document.querySelector(
        '.jobs-description-content__text'
    );

    // Indeed
    const indeedJD = document.querySelector(
        '#jobDescriptionText'
    );

    // Internshala
    const internshalaJD = document.querySelector(
        '.text-container'
    );

    if (linkedinJD) {
        jd = linkedinJD.innerText;
    }
    else if (indeedJD) {
        jd = indeedJD.innerText;
    }
    else if (internshalaJD) {
        jd = internshalaJD.innerText;
    }
    else {
        jd = document.body.innerText;
    }

    chrome.storage.local.set({
        jd: jd
    });

    console.log("Job Description Saved");
}

extractJobDescription();