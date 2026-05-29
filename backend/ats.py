# import os
# import json
# from sentence_transformers import SentenceTransformer, util
# import google.generativeai as genai

# # Load the Semantic Matching Model (Downloads ~80MB on first run)
# semantic_model = SentenceTransformer('all-MiniLM-L6-v2')
# def generate_ai_cover_letter(resume_text, jd_text):
#     # Ensure API key is configured (it might already be in your advanced_ats_analysis function)
#     genai.configure(api_key=os.environ.get("GEMINI_API_KEY", "YOUR_API_KEY_HERE"))
#     model = genai.GenerativeModel('gemini-2.5-flash')
    
#     prompt = f"""
#     You are an expert career coach and copywriter.
#     Write a highly persuasive, concise cover letter (max 3 paragraphs, under 300 words).
#     Use the provided Resume to highlight the candidate's strengths, and specifically tailor it to the Job Description.
#     Focus on bridging any skill gaps by emphasizing a strong ability to learn.
#     Do not include generic placeholders like [Your Name] or [Company Name] if you can extract them from the text, otherwise leave them blank.
    
#     Job Description: {jd_text[:3000]}...
#     Resume Text: {resume_text[:3000]}...
#     """

#     try:
#         response = model.generate_content(prompt)
#         return response.text
#     except Exception as e:
#         return f"Error generating cover letter: {str(e)}"
    
# def advanced_ats_analysis(resume_text, jd_text):
#     # --- STEP 3: SEMANTIC MATCHING ---
#     # Convert texts to tensor embeddings and calculate Cosine Similarity
#     resume_embedding = semantic_model.encode(resume_text, convert_to_tensor=True)
#     jd_embedding = semantic_model.encode(jd_text, convert_to_tensor=True)
    
#     cosine_scores = util.cos_sim(resume_embedding, jd_embedding)
#     semantic_score = round(cosine_scores.item() * 100, 2)

#     # --- STEPS 2 & 4: GEMINI SUGGESTIONS & OPTIMIZATION ---
#     # Make sure to set your API key in your terminal/environment
#     # export GEMINI_API_KEY="your_api_key_here"
#     genai.configure(api_key=os.environ.get("GEMINI_API_KEY", "YOUR_API_KEY_HERE"))
    
#     model = genai.GenerativeModel('gemini-2.5-flash')
    
#     prompt = f"""
#     You are an expert ATS system and technical recruiter. 
#     Analyze the following Job Description and Resume. 
    
#     Job Description: {jd_text[:3000]}...
#     Resume Text: {resume_text[:3000]}...

#     Provide a JSON response with exactly these keys:
#     "matched_skills": [list of top 5 keywords found in both]
#     "missing_skills": [list of top 5 important keywords in JD missing from resume]
#     "improvement_suggestions": [list of 2 actionable tips to improve the resume]
#     "optimized_bullets": [list of 2 rewritten resume bullets to better match the JD semantics]
#     """

#     try:
#         # Force JSON output for robust parsing
#         response = model.generate_content(
#             prompt,
#             generation_config={"response_mime_type": "application/json"}
#         )
#         ai_insights = json.loads(response.text)
#     except Exception as e:
#         ai_insights = {
#             "matched_skills": ["Error fetching from AI"],
#             "missing_skills": ["Error fetching from AI"],
#             "improvement_suggestions": [f"Backend Error: {str(e)}"],
#             "optimized_bullets": []
#         }

#     return {
#         "score": int(semantic_score),
#         "matched_skills": ai_insights.get("matched_skills", []),
#         "missing_skills": ai_insights.get("missing_skills", []),
#         "improvement_suggestions": ai_insights.get("improvement_suggestions", []),
#         "optimized_bullets": ai_insights.get("optimized_bullets", [])
#     }
import os
import json
import re
import concurrent.futures
from sentence_transformers import SentenceTransformer, util
import google.generativeai as genai

# 1. LOAD MODEL GLOBALLY (This makes scoring instant after the server starts)
print("Loading Semantic Engine into memory...")
semantic_model = SentenceTransformer('all-MiniLM-L6-v2')
print("Engine Loaded!")

# 2. CONFIGURE GEMINI (Put your actual API key here)
genai.configure(api_key=os.environ.get("GEMINI_API_KEY", "YOUR_API_KEY_HERE"))

def get_gemini_insights(resume_text, jd_text):
    """Fetches the JSON analysis from Gemini in a background thread."""
    model = genai.GenerativeModel('gemini-2.5-flash')
    
    # Stricter prompt explicitly banning internal quotes and markdown
    prompt = f"""
    You are an automated API. You must respond with ONLY raw, valid JSON. 
    DO NOT include markdown formatting.
    DO NOT use quotation marks inside your strings (use single quotes if necessary).
    
    Job Description: {jd_text[:3000]}...
    Resume Text: {resume_text[:3000]}...

    Required JSON structure:
    {{
        "matched_skills": ["string", "string"],
        "missing_skills": ["string", "string"],
        "improvement_suggestions": ["string", "string"],
        "optimized_bullets": ["string", "string"]
    }}
    """
    try:
        response = model.generate_content(prompt, generation_config={"response_mime_type": "application/json"})
        raw_text = response.text.strip()
        
        # Bulletproof JSON extraction: finds everything between the first { and last }
        json_match = re.search(r'\{.*\}', raw_text, re.DOTALL)
        if json_match:
            clean_json = json_match.group(0)
        else:
            clean_json = raw_text
            
        # Strip trailing commas (a very common AI mistake that breaks JSON)
        clean_json = re.sub(r',\s*([\]}])', r'\1', clean_json)
            
        return json.loads(clean_json)
        
    except Exception as e:
        # If it still fails, print the exact broken text to the terminal so we can see why
        print(f"\n--- JSON PARSING ERROR ---")
        print(f"Error Details: {e}")
        try:
            print(f"Raw AI Output: {response.text}")
        except:
            pass
        print(f"--------------------------\n")
        
        return {
            "matched_skills": ["Error parsing AI data"],
            "missing_skills": ["Error parsing AI data"],
            "improvement_suggestions": ["Please click 'Analyze & Optimize' again to retry."],
            "optimized_bullets": []
        }
    
def advanced_ats_analysis(resume_text, jd_text):
    # --- PARALLEL EXECUTION ---
    with concurrent.futures.ThreadPoolExecutor() as executor:
        # Start asking Gemini for text in the background
        future_insights = executor.submit(get_gemini_insights, resume_text, jd_text)
        
        # While Gemini is thinking, calculate the score locally (Instantly)
        resume_embedding = semantic_model.encode(resume_text, convert_to_tensor=True)
        jd_embedding = semantic_model.encode(jd_text, convert_to_tensor=True)
        cosine_scores = util.cos_sim(resume_embedding, jd_embedding)
        semantic_score = int(round(cosine_scores.item() * 100, 2))
        
        # Wait for Gemini to finish writing
        ai_insights = future_insights.result()

    return {
        "score": semantic_score,
        "matched_skills": ai_insights.get("matched_skills", []),
        "missing_skills": ai_insights.get("missing_skills", []),
        "improvement_suggestions": ai_insights.get("improvement_suggestions", []),
        "optimized_bullets": ai_insights.get("optimized_bullets", [])
    }

def generate_ai_cover_letter(resume_text, jd_text):
    model = genai.GenerativeModel('gemini-2.5-flash')
    prompt = f"""
    Write a highly persuasive, concise cover letter (max 3 paragraphs, under 300 words).
    Use the provided Resume to highlight the candidate's strengths, and specifically tailor it to the Job Description.
    Focus on bridging any skill gaps by emphasizing a strong ability to learn.
    Do not include generic placeholders like [Your Name] or [Company Name] if you can extract them from the text, otherwise leave them blank.
    
    Job Description: {jd_text[:3000]}...
    Resume Text: {resume_text[:3000]}...
    """
    try:
        response = model.generate_content(prompt)
        return response.text
    except Exception as e:
        return f"Error generating cover letter: {str(e)}"