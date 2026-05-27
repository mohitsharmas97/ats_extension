from flask import Flask, request, jsonify
from flask_cors import CORS

from parser import extract_resume_text
from ats import advanced_ats_analysis

app = Flask(__name__)
CORS(app)

@app.route('/analyze', methods=['POST'])
def analyze_resume():
    if 'resume' not in request.files:
        return jsonify({"error": "Resume not uploaded"}), 400

    resume_file = request.files['resume']
    jd = request.form.get('jd')

    if not jd:
        return jsonify({"error": "Job description missing"}), 400

    # Extract text from PDF
    resume_text = extract_resume_text(resume_file)

    # Run Semantic Match & Gemini Optimizations
    result = advanced_ats_analysis(resume_text, jd)

    return jsonify(result)

if __name__ == '__main__':
    # Threaded=True allows handling multiple requests smoothly
    app.run(debug=True, threaded=True)