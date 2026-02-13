from app import db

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
