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
            <p style="font-size: 14px; color: #555;">Upload resume to analyze against this job.</p>
            <input type="file" id="ats-resume-input" accept=".pdf" style="margin-bottom: 15px; width: 100%;">
            
            <button id="ats-analyze-btn" style="width: 100%; padding: 12px; background: #0a66c2; color: white; border: none; border-radius: 5px; cursor: pointer; font-weight: bold;">
                Analyze & Optimize ✨
            </button>
            
            <div id="ats-loading" style="display:none; margin-top: 15px; color: #0a66c2; text-align: center; font-weight: bold;">
                Running Semantic Engine & Gemini...
            </div>
            
            <div id="ats-results" style="display:none; margin-top: 20px;">
                <h3 id="ats-score" style="text-align: center; font-size: 24px; color: #0a66c2; border-bottom: 2px solid #eee; padding-bottom: 10px;"></h3>
                
                <h4 style="margin-bottom: 5px;">✅ Matched</h4>
                <p id="ats-matched" style="font-size: 13px; color: #2e7d32; margin: 0;"></p>
                
                <h4 style="margin-bottom: 5px;">❌ Missing Skills</h4>
                <p id="ats-missing" style="font-size: 13px; color: #c62828; margin: 0;"></p>
                
                <h4 style="margin-bottom: 5px;">💡 AI Suggestions</h4>
                <ul id="ats-suggestions" style="font-size: 13px; padding-left: 20px; color: #444;"></ul>
                
                <h4 style="margin-bottom: 5px;">✨ Optimized Bullets for JD</h4>
                <ul id="ats-optimized" style="font-size: 13px; padding-left: 20px; color: #444; background: #f3f9ff; padding: 10px 10px 10px 25px; border-radius: 5px; border-left: 3px solid #0a66c2;"></ul>
            </div>
        </div>
    `;

    // Inject Styles dynamically
    const style = document.createElement('style');
    style.innerHTML = `
        #ats-sidebar-container {
            position: fixed; top: 0; right: 0; width: 380px; height: 100vh;
            background: #ffffff; box-shadow: -4px 0 15px rgba(0,0,0,0.15);
            z-index: 999999; display: flex; flex-direction: column;
            font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
        }
        #ats-header {
            background: #0a66c2; color: white; padding: 15px;
            display: flex; justify-content: space-between; align-items: center;
        }
        #ats-analyze-btn:hover { background: #004182; }
    `;
    
    document.head.appendChild(style);
    document.body.appendChild(sidebar);

    // Sidebar Interactions
    document.getElementById('ats-close-btn').addEventListener('click', () => {
        sidebar.style.display = 'none';
    });

    document.getElementById('ats-analyze-btn').addEventListener('click', async () => {
        const fileInput = document.getElementById('ats-resume-input');
        const file = fileInput.files[0];
        if (!file) { alert('Please upload a resume first.'); return; }

        const jd = extractJobDescription();
        
        document.getElementById('ats-loading').style.display = 'block';
        document.getElementById('ats-results').style.display = 'none';

        const formData = new FormData();
        formData.append('resume', file);
        formData.append('jd', jd);

        try {
            const response = await fetch('http://localhost:5000/analyze', {
                method: 'POST',
                body: formData
            });
            const data = await response.json();

            document.getElementById('ats-score').innerText = `${data.score}% Match`;
            document.getElementById('ats-matched').innerText = data.matched_skills.join(', ');
            document.getElementById('ats-missing').innerText = data.missing_skills.join(', ');
            
            document.getElementById('ats-suggestions').innerHTML = 
                data.improvement_suggestions.map(s => `<li style="margin-bottom: 8px;">${s}</li>`).join('');
                
            document.getElementById('ats-optimized').innerHTML = 
                data.optimized_bullets.map(b => `<li style="margin-bottom: 8px;">${b}</li>`).join('');

            document.getElementById('ats-loading').style.display = 'none';
            document.getElementById('ats-results').style.display = 'block';
            
        } catch (error) {
            console.error(error);
            alert("Backend Error: Make sure your Flask app is running on port 5000");
            document.getElementById('ats-loading').style.display = 'none';
        }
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
setTimeout(injectTriggerButton, 2000); // Slight delay to ensure React/LinkedIn finishes loading