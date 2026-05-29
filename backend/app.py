from flask import Flask, request, jsonify
from flask_cors import CORS
from dotenv import load_dotenv

load_dotenv()


from parser import extract_resume_text
# Make sure BOTH functions are imported here from ats
from ats import advanced_ats_analysis, generate_ai_cover_letter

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


@app.route('/generate-cover-letter', methods=['POST'])
def get_cover_letter():
    if 'resume' not in request.files:
        return jsonify({"error": "Resume not uploaded"}), 400

    resume_file = request.files['resume']
    jd = request.form.get('jd')

    if not jd:
        return jsonify({"error": "Job description missing"}), 400

    # Extract text from PDF
    resume_text = extract_resume_text(resume_file)

    # Generate Cover Letter
    cover_letter_text = generate_ai_cover_letter(resume_text, jd)
    return jsonify({"cover_letter": cover_letter_text})


# Keep exactly ONE entry point at the very bottom of the file
if __name__ == '__main__':
    app.run(debug=True, use_reloader=False, threaded=True)