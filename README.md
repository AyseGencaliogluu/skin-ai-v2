# Skin AI V2

An AI-powered adaptive skincare recommendation system developed as a Computer Engineering graduation project.

## Overview

Skin AI V2 is a mobile application that analyzes facial images using deep learning techniques and provides personalized skincare recommendations.

The system detects the user's face, classifies skin type, identifies possible skin concerns, generates personalized skincare routines, and presents the results through a modern mobile interface.

This project was developed using a client-server architecture consisting of a React Native mobile application and a Flask-based AI backend.

---

## Features

- Facial image upload and camera support
- Automatic face detection using YOLOv8-Face
- Skin type classification using EfficientNetB0
- AI-generated skincare recommendations
- Personalized morning and evening skincare routines
- User registration and login
- Analysis history
- Modern React Native mobile interface

---

## Technologies

### Mobile
- React Native
- Expo
- TypeScript
- Expo Router

### Backend
- Python
- Flask
- TensorFlow
- OpenCV
- SQLite

### AI Models
- YOLOv8-Face
- EfficientNetB0

---

## System Architecture

```
Mobile Application
        │
        ▼
 Flask REST API
        │
 ├── Face Detection (YOLOv8)
 ├── Skin Classification (EfficientNet)
 ├── Recommendation Engine
 └── SQLite Database
```

---

## Project Structure

```
skin-ai-v2/
│
├── backend/
│   ├── ai/
│   ├── recommendation/
│   ├── database/
│   ├── uploads/
│   └── app.py
│
├── mobile/
│   ├── src/
│   ├── assets/
│   └── package.json
│
└── README.md
```

---

## Installation

### Backend

```bash
cd backend

python -m venv venv

venv\Scripts\activate

pip install -r requirements.txt

python app.py
```

### Mobile

```bash
cd mobile

npm install

npx expo start
```

---

## Workflow

1. User uploads or captures a facial image.
2. Face detection is performed using YOLOv8.
3. The detected face is cropped.
4. EfficientNet classifies the skin type.
5. Skin concerns are analyzed.
6. Personalized skincare recommendations are generated.
7. Morning and evening routines are displayed.
8. Analysis history is stored in the database.

---

## Dataset

The skin classification model was trained using a publicly available facial skin dataset containing multiple skin types including:

- Oily
- Dry
- Combination
- Normal

---

## Screenshots

Mobile application screenshots will be added here.

---

## Future Improvements

- Cloud deployment
- Dermatologist dashboard
- Multi-language support
- Advanced skin condition detection
- Product recommendation engine
- User progress tracking

---

## Author

**Ayşe Gençalioğlu**

Computer Engineering

Çukurova University

Graduation Project (2026)

---

## License

This project was developed for academic purposes as a graduation project.
