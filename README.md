# 🌱 AI-Powered Plant Disease Detector

An end-to-end AI application designed to detect plant diseases from leaf images. This project utilizes a Deep Learning model (CNN) trained on the PlantVillage dataset to classify images into 15 different disease categories with high accuracy.

## ✨ Features

- **Accurate Detection:** Classifies 15 different plant diseases and healthy states.
- **Real-time Predictions:** Upload an image and get instant results.
- **Confidence Scores:** Displays the model's confidence in its prediction.
- **User-Friendly Interface:** Modern React-based frontend.
- **RESTful API:** Flask-based backend for easy integration.

## 🌿 Supported Classes

The model can detect the following conditions across Peppers, Potatoes, and Tomatoes:

1. **Pepper Bell:** Bacterial Spot, Healthy
2. **Potato:** Early Blight, Late Blight, Healthy
3. **Tomato:**
   - Bacterial Spot
   - Early Blight
   - Late Blight
   - Leaf Mold
   - Septoria Leaf Spot
   - Spider Mites (Two-spotted spider mite)
   - Target Spot
   - Tomato Mosaic Virus
   - Tomato Yellow Leaf Curl Virus
   - Healthy

## 🛠️ Tech Stack

- **Frontend:** React, Vite, Axios, CSS
- **Backend:** Python, Flask, Flask-CORS
- **Machine Learning:** TensorFlow, Keras, NumPy, Pillow
- **Dataset:** [PlantVillage](https://www.kaggle.com/datasets/emmarex/plantdisease)

## 📂 Project Structure

```
Plant_Disease_project/
├── backend/
│   ├── app.py
│   ├── plant_disease_model.h5
│   └── requirements.txt
├── frontend/
│   ├── src/
│   ├── public/
│   └── package.json
├── Dataset/
├── Plant_Disease.ipynb
└── README.md
```

## 🚀 Getting Started

Follow these steps to set up and run the application locally.

### Prerequisites

- **Python 3.8+**
- **Node.js & npm**

### 1. Backend Setup (Flask API)

Navigate to the backend directory:

```bash
cd backend
```

Create and activate a virtual environment:

```bash
# Windows
python -m venv venv
venv\Scripts\activate

# Mac/Linux
python3 -m venv venv
source venv/bin/activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Start the server:

```bash
python app.py
```

The backend will run at `http://127.0.0.1:5000`.

### 2. Frontend Setup (React UI)

Open a new terminal and navigate to the frontend directory:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

The frontend will typically run at `http://localhost:5173`.

## 🧠 Model Information

- **Architecture:** Convolutional Neural Network (CNN)
- **Input Size:** 224x224 pixels
- **Training Data:** [PlantVillage Dataset](https://www.kaggle.com/datasets/emmarex/plantdisease) (Split into Train/Validation)

## 📝 License

This project is open-source and available for educational purposes.
