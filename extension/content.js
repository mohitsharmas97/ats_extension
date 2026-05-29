// content.js

function extractJobDescription() {
    let jd = "";
    const linkedinJD = document.querySelector('.jobs-description-content__text');
    const indeedJD = document.querySelector('#jobDescriptionText');
    const internshalaJD = document.querySelector('.text-container');

    if (linkedinJD) jd = linkedinJD.innerText;
    else if (indeedJD) jd = indeedJD.innerText;
    else if (internshalaJD) jd = internshalaJD.innerText;
    else jd = document.body.innerText;

    return jd;
}

function injectSidebar() {
    if(document.getElementById('ats-sidebar-container')) return;

    const sidebar = document.createElement('div');
    sidebar.id = 'ats-sidebar-container';
    
    sidebar.innerHTML = `
        <div id="ats-header">
            <h2 style="margin: 0; font-size: 18px;">ATS Matcher Pro</h2>
            <button id="ats-close-btn" style="background:none; border:none; color:white; font-size:24px; cursor:pointer;">&times;</button>
        </div>
        <div id="ats-body" style="padding: 15px; overflow-y: auto; flex-grow: 1;">
            
            <div id="ats-drop-zone" style="border: 2px dashed #0a66c2; border-radius: 8px; padding: 20px; text-align: center; cursor: pointer; background: #f9f9f9; margin-bottom: 15px; transition: 0.3s;">
                <span id="ats-file-name" style="color: #555; font-weight: bold;">📄 Drop Resume PDF Here or Click to Browse</span>
                <input type="file" id="ats-resume-input" accept=".pdf" style="display: none;">
            </div>
            
            <button id="ats-analyze-btn" style="width: 100%; padding: 12px; background: #0a66c2; color: white; border: none; border-radius: 5px; cursor: pointer; font-weight: bold; font-size: 15px;">
                Analyze & Optimize ✨
            </button>
            
            <div id="ats-loading" style="display:none; margin-top: 20px; text-align: center;">
                <div class="ats-spinner"></div>
                <p style="color: #0a66c2; font-weight: bold; margin-top: 10px;">Running Semantic Engine & Gemini...</p>
            </div>
            
            <div id="ats-results" style="display:none; margin-top: 20px;">
                
                <div style="display: flex; justify-content: center; margin-bottom: 15px;">
                    <div class="ats-progress-ring" id="ats-score-ring">
                        <span id="ats-score-text">0%</span>
                    </div>
                </div>
                
                <h4 style="margin-bottom: 5px;">✅ Matched</h4>
                <p id="ats-matched" style="font-size: 13px; color: #2e7d32; margin: 0;"></p>
                
                <h4 style="margin-bottom: 5px; margin-top: 15px;">❌ Missing Skills</h4>
                <p id="ats-missing" style="font-size: 13px; color: #c62828; margin: 0;"></p>
                
                <h4 style="margin-bottom: 5px; margin-top: 15px;">💡 AI Suggestions</h4>
                <ul id="ats-suggestions" style="font-size: 13px; padding-left: 20px; color: #444; margin-top: 5px;"></ul>
                
                <h4 style="margin-bottom: 5px; margin-top: 15px;">✨ Optimized Bullets for JD</h4>
                <ul id="ats-optimized" style="font-size: 13px; padding-left: 20px; color: #444; background: #f3f9ff; padding: 10px 10px 10px 25px; border-radius: 5px; border-left: 3px solid #0a66c2; margin-top: 5px;"></ul>
                
                <button id="ats-cover-letter-btn" style="width: 100%; padding: 10px; background: #2e7d32; color: white; border: none; border-radius: 5px; cursor: pointer; font-weight: bold; margin-top: 20px;">
                    ✍️ Generate Cover Letter
                </button>
                <div id="ats-cl-loading" style="display: none; text-align: center; font-size: 12px; margin-top: 10px; color: #2e7d32;">Writing...</div>
                <textarea id="ats-cover-letter-box" style="display:none; width: 100%; height: 200px; margin-top: 10px; padding: 10px; font-family: sans-serif; font-size: 12px; border: 1px solid #ccc; border-radius: 5px; box-sizing: border-box; resize: vertical;"></textarea>
            
                <div style="margin-top: 15px;">
                    <button id="ats-export-btn" style="width: 100%; padding: 10px; background: #1565c0; color: white; border: none; border-radius: 6px; cursor: pointer; font-weight: 600; font-size: 13px; display: none;">
                        ⬇️ Download Optimized Content (.txt)
                    </button>
                </div>
                
            </div>
        </div>
    `;

    // Inject Styles dynamically
    const style = document.createElement('style');
    style.innerHTML = `
        #ats-sidebar-container { position: fixed; top: 0; right: 0; width: 400px; height: 100vh; background: #ffffff; box-shadow: -4px 0 15px rgba(0,0,0,0.15); z-index: 999999; display: flex; flex-direction: column; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; }
        #ats-header { background: #0a66c2; color: white; padding: 15px; display: flex; justify-content: space-between; align-items: center; }
        #ats-analyze-btn:hover { background: #004182; }
        #ats-cover-letter-btn:hover { background: #1b5e20; }
        #ats-export-btn:hover { background: #0d47a1; }
        .ats-spinner { border: 4px solid #f3f3f3; border-top: 4px solid #0a66c2; border-radius: 50%; width: 30px; height: 30px; animation: spin 1s linear infinite; margin: 0 auto; }
        @keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
        .ats-progress-ring { width: 100px; height: 100px; border-radius: 50%; display: flex; align-items: center; justify-content: center; background: conic-gradient(#0a66c2 0%, #e0e0e0 0%); font-size: 22px; font-weight: bold; color: #0a66c2; transition: background 1s ease-out; }
        .ats-progress-ring span { background: white; width: 80px; height: 80px; border-radius: 50%; display: flex; align-items: center; justify-content: center; }
    `;
    
    document.head.appendChild(style);
    document.body.appendChild(sidebar);

    // --- Drag and Drop Logic ---
    const dropZone = document.getElementById('ats-drop-zone');
    const fileInput = document.getElementById('ats-resume-input');
    const fileNameDisplay = document.getElementById('ats-file-name');

    dropZone.addEventListener('click', () => fileInput.click());
    dropZone.addEventListener('dragover', (e) => { e.preventDefault(); dropZone.style.background = '#e3f2fd'; });
    dropZone.addEventListener('dragleave', () => dropZone.style.background = '#f9f9f9');
    dropZone.addEventListener('drop', (e) => {
        e.preventDefault();
        dropZone.style.background = '#f9f9f9';
        if (e.dataTransfer.files.length > 0) {
            fileInput.files = e.dataTransfer.files;
            fileNameDisplay.innerText = `📄 ${fileInput.files[0].name}`;
            fileNameDisplay.style.color = '#0a66c2';
        }
    });

    fileInput.addEventListener('change', () => {
        if(fileInput.files.length > 0) {
            fileNameDisplay.innerText = `📄 ${fileInput.files[0].name}`;
            fileNameDisplay.style.color = '#0a66c2';
        }
    });

    // Sidebar Close Interaction
    document.getElementById('ats-close-btn').addEventListener('click', () => {
        sidebar.style.display = 'none';
    });

    // --- Analyze Button Logic ---
    document.getElementById('ats-analyze-btn').addEventListener('click', async () => {
        const file = fileInput.files[0];
        if (!file) { alert('Please drop or upload a resume first.'); return; }

        const jd = extractJobDescription();
        
        document.getElementById('ats-loading').style.display = 'block';
        document.getElementById('ats-results').style.display = 'none';
        document.getElementById('ats-cover-letter-box').style.display = 'none';
        document.getElementById('ats-export-btn').style.display = 'none';

        const formData = new FormData();
        formData.append('resume', file);
        formData.append('jd', jd);

        try {
            const response = await fetch('http://localhost:5000/analyze', {
                method: 'POST',
                body: formData
            });
            const data = await response.json();

            // Update Progress Ring
            const score = data.score;
            document.getElementById('ats-score-text').innerText = `${score}%`;
            document.getElementById('ats-score-ring').style.background = `conic-gradient(#0a66c2 ${score}%, #e0e0e0 ${score}%)`;

            document.getElementById('ats-matched').innerText = data.matched_skills.join(', ');
            document.getElementById('ats-missing').innerText = data.missing_skills.join(', ');
            
            document.getElementById('ats-suggestions').innerHTML = 
                data.improvement_suggestions.map(s => `<li style="margin-bottom: 8px;">${s}</li>`).join('');
                
            document.getElementById('ats-optimized').innerHTML = 
                data.optimized_bullets.map(b => `<li style="margin-bottom: 8px;">${b}</li>`).join('');

            document.getElementById('ats-loading').style.display = 'none';
            document.getElementById('ats-results').style.display = 'block';
            
            // SHOW THE EXPORT BUTTON ONCE DATA IS LOADED
            document.getElementById('ats-export-btn').style.display = 'block';
            
        } catch (error) {
            console.error(error);
            alert("Backend Error: Ensure Flask is running on localhost:5000");
            document.getElementById('ats-loading').style.display = 'none';
        }
    });

    // --- Generate Cover Letter Logic ---
    document.getElementById('ats-cover-letter-btn').addEventListener('click', async () => {
        const file = fileInput.files[0];
        const jd = extractJobDescription();
        
        document.getElementById('ats-cl-loading').style.display = 'block';
        const coverLetterBox = document.getElementById('ats-cover-letter-box');
        coverLetterBox.style.display = 'none';

        const formData = new FormData();
        formData.append('resume', file);
        formData.append('jd', jd);

        try {
            const response = await fetch('http://localhost:5000/generate-cover-letter', {
                method: 'POST',
                body: formData
            });
            const data = await response.json();

            coverLetterBox.value = data.cover_letter;
            document.getElementById('ats-cl-loading').style.display = 'none';
            coverLetterBox.style.display = 'block';
        } catch (error) {
            console.error(error);
            alert("Failed to generate cover letter.");
            document.getElementById('ats-cl-loading').style.display = 'none';
        }
    });

    // --- Instant Export Feature ---
    document.getElementById('ats-export-btn').addEventListener('click', () => {
        const score = document.getElementById('ats-score-text').innerText;
        const missingSkills = document.getElementById('ats-missing').innerText;
        
        const bulletsNodes = document.querySelectorAll('#ats-optimized li');
        let optimizedBullets = "";
        bulletsNodes.forEach(node => optimizedBullets += `• ${node.innerText}\n`);
        
        const coverLetter = document.getElementById('ats-cover-letter-box').value || "No cover letter generated.";

        const fileContent = `
=============================================
ATS MATCHER PRO - OPTIMIZATION ACTION PLAN
=============================================
Overall Match Score: ${score}

MISSING CRITICAL SKILLS TO ADD:
${missingSkills}

OPTIMIZED RESUME BULLETS:
${optimizedBullets}

CUSTOM COVER LETTER:
${coverLetter}
=============================================
Good luck with your application!
`;

        const blob = new Blob([fileContent], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'ATS_Optimized_Application.txt';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    });
}

// Add the Floating Trigger Button to the website
function injectTriggerButton() {
    if(document.getElementById('ats-trigger-btn')) return;
    
    const btn = document.createElement('button');
    btn.id = 'ats-trigger-btn';
    btn.innerText = "🚀 AI ATS Matcher";
    btn.style.cssText = "position: fixed; bottom: 30px; right: 30px; z-index: 999998; padding: 12px 24px; background: #0a66c2; color: white; border: none; border-radius: 50px; box-shadow: 0 4px 10px rgba(0,0,0,0.2); font-weight: bold; cursor: pointer; font-family: sans-serif;";
    
    btn.addEventListener('click', () => {
        let sidebar = document.getElementById('ats-sidebar-container');
        if(!sidebar) injectSidebar();
        else sidebar.style.display = 'flex';
    });
    
    document.body.appendChild(btn);
}

// Run script injection
setTimeout(injectTriggerButton, 2000);