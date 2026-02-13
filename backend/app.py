from flask import Flask, request, jsonify
import joblib
from flask_sqlalchemy import SQLAlchemy
from urllib.parse import unquote
from flask_cors import CORS
import pandas as pd
import os

app = Flask(__name__)
CORS(app)

# =======================================================
# DATABASE CONFIG
# =======================================================
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///database.db'
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

db = SQLAlchemy(app)

# =======================================================
# HISTORY MODEL
# =======================================================
class History(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    text = db.Column(db.Text, nullable=False)
    prediction = db.Column(db.String(20), nullable=False)

    def to_dict(self):
        return {
            "id": self.id,
            "text": self.text,
            "prediction": self.prediction
        }


# =======================================================
# LOAD MODEL & TF-IDF
# =======================================================
model = joblib.load("sentiment_model.joblib")
vectorizer = joblib.load("tfidf_vectorizer.joblib")


# =======================================================
# LOAD LEXICON
# =======================================================
def load_lexicon(path):
    if not os.path.exists(path):
        return []
    with open(path, "r", encoding="utf-8") as f:
        return [w.strip().lower() for w in f.readlines() if w.strip()]

lexicon_positive = load_lexicon("lexicon/positive.txt")
lexicon_negative = load_lexicon("lexicon/negative.txt")
lexicon_neutral = load_lexicon("lexicon/neutral.txt")


def lexicon_predict(text):
    text = text.lower()
    score = 0

    for word in text.split():
        if word in lexicon_positive:
            score += 1
        elif word in lexicon_negative:
            score -= 1

    if score > 0:
        return "positif"
    elif score < 0:
        return "negatif"
    else:
        return "netral"


# =======================================================
# FILE MAPPING CSV
# =======================================================
PLACE_TO_FILE = {
    "obelix sea view": "Obelix_cleaned.csv",
    "heha sky view": "HehaSkyView_cleaned.csv",
    "pantai watu kodok": "PantaiWatuKodok_cleaned.csv",
    "jalan malioboro": "Malioboro_cleaned.csv",
    "ibarbo park": "IbarboPark_cleaned.csv",
    "sindu kusuma edu park": "SinduKusumaEduPark_cleaned.csv",
    "taman pelangi": "TamanPelangi_cleaned.csv",
}

CSV_FOLDER = "data"

filename = PLACE_TO_FILE.get(place.lower())
if not filename:
    print("PLACE TIDAK ADA DI MAP:", place.lower())
    return jsonify([])   # jangan error, cukup return empty list


df = pd.read_csv(filename)


# =======================================================
# ROOT TEST
# =======================================================
@app.route("/", methods=["GET"])
def home():
    return jsonify({"message": "API Aktif"})


# =======================================================
# PREDICT SENTIMEN (ML + Lexicon Hybrid)
# =======================================================
@app.route("/predict", methods=["POST"])
def predict():
    try:
        data = request.get_json()
        text = data.get("text", "").strip()

        if not text:
            return jsonify({"error": "Teks tidak boleh kosong"}), 400

        vec = vectorizer.transform([text])
        ml_pred = model.predict(vec)[0]
        lex_pred = lexicon_predict(text)

        if len(text.split()) <= 2:
            final_pred = lex_pred
        else:
            final_pred = ml_pred

        newRecord = History(text=text, prediction=final_pred)
        db.session.add(newRecord)
        db.session.commit()

        return jsonify({
            "text": text,
            "prediction": final_pred,
            "ml_prediction": ml_pred,
            "lexicon_prediction": lex_pred
        })

    except Exception as e:
        return jsonify({"error": str(e)}), 500


# =======================================================
# CHART SENTIMEN PER DESTINASI
# =======================================================
@app.route("/chart/<place>", methods=["GET"])
def chart(place):

    key = place.lower().strip()

    if key not in PLACE_TO_FILE:
        return jsonify({"positif": 0, "negatif": 0, "netral": 0})

    filepath = os.path.join(CSV_FOLDER, PLACE_TO_FILE[key])

    if not os.path.exists(filepath):
        return jsonify({"positif": 0, "negatif": 0, "netral": 0})

    df = pd.read_csv(filepath)
    df.columns = [c.lower().strip() for c in df.columns]

    if "sentiment" not in df.columns:
        return jsonify({"positif": 0, "negatif": 0, "netral": 0})

    df["sentiment"] = (
        df["sentiment"].astype(str).str.lower().str.strip().replace({
            "positive": "positif",
            "negative": "negatif",
            "neutral": "netral",
            "pos": "positif",
            "neg": "negatif",
        })
    )

    positif = (df["sentiment"] == "positif").sum()
    negatif = (df["sentiment"] == "negatif").sum()
    netral = (df["sentiment"] == "netral").sum()

    return jsonify({
        "positif": int(positif),
        "negatif": int(negatif),
        "netral": int(netral)
    })


# =======================================================
# GET KOMENTAR — AUTO DETECT KOLOM CSV
# =======================================================
# GET KOMENTAR — RAW + CLEANED + SENTIMENT
@app.route("/comments/<place>", methods=["GET"])
def comments(place):

    key = unquote(place).lower().strip()

    print("REQUEST:", key)

    # Ambil nama file yang benar dari mapping
    filename = PLACE_TO_FILE.get(key)
    if not filename:
        print("ERROR: PLACE NOT FOUND IN MAP:", key)
        return jsonify([])

    filepath = os.path.join(CSV_FOLDER, filename)

    if not os.path.exists(filepath):
        print("FILE TIDAK DITEMUKAN:", filepath)
        return jsonify([])

    df = pd.read_csv(filepath)
    df.columns = [c.lower().strip() for c in df.columns]

    print("\n\n=== DEBUG CSV ===")
    print("FILE:", filepath)
    print("COLUMNS:", df.columns.tolist())
    print("TOTAL ROW:", len(df))
    print("====================\n\n")

    raw_cols = ["text", "ulasan", "review", "komentar", "raw"]
    clean_cols = ["clean_text", "clean", "cleaned", "processed", "cleaned_text"]
    sentiment_cols = ["sentiment", "sentimen", "hasil_sentimen", "label"]

    raw_col = next((c for c in raw_cols if c in df.columns), None)
    clean_col = next((c for c in clean_cols if c in df.columns), None)
    sentiment_col = next((c for c in sentiment_cols if c in df.columns), None)

    if not raw_col or not clean_col or not sentiment_col:
        print("KOLOM CSV TIDAK LENGKAP:", df.columns)
        return jsonify([])

    df[sentiment_col] = (
        df[sentiment_col]
        .astype(str).str.lower().str.strip()
    )

    comments_list = [
        {
            "raw": row[raw_col],
            "clean": row[clean_col],
            "sentiment": row[sentiment_col],
        }
        for _, row in df.iterrows()
    ]

    return jsonify(comments_list)



# =======================================================
# HISTORY
# =======================================================
@app.route("/history", methods=["GET"])
def get_history():
    rows = History.query.all()
    return jsonify([r.to_dict() for r in rows])


@app.route("/history/clear", methods=["DELETE"])
def clear_history():
    History.query.delete()
    db.session.commit()
    return jsonify({"message": "History cleared"})


# =======================================================
# RUN SERVER
# =======================================================
if __name__ == "__main__":
    with app.app_context():
        db.create_all()

    app.run(debug=True)
