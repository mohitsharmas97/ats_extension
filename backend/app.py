from flask import Flask, request, jsonify
from flask_cors import CORS

from parser import extract_resume_text
from ats import calculate_ats_score

app = Flask(__name__)

CORS(app)


@app.route('/analyze', methods=['POST'])
def analyze_resume():

    if 'resume' not in request.files:
        return jsonify({
            "error": "Resume not uploaded"
        })

    resume_file = request.files['resume']

    jd = request.form.get('jd')

    resume_text = extract_resume_text(resume_file)

    result = calculate_ats_score(
        resume_text,
        jd
    )

    return jsonify(result)


if __name__ == '__main__':
    app.run(debug=True)