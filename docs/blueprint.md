# **App Name**: AI Image Sensei

## Core Features:

- Image Capture/Upload: Capture images via device camera or upload from local storage.
- Real-Time Prediction: Send images to the FastAPI backend for real-time AI classification.
- Classification History: Display a user-specific history of classified images with predicted categories from Firestore.
- Firestore Storage: Store classified images, and prediction results for analytics and history using Firestore.
- User Authentication: Allow users to authenticate via email/password or anonymously, managed with Firebase Auth. (optional)
- Backend Endpoint Integration: Efficiently call the FastAPI backend for image classification predictions.
- Image enhancement recommendation: Use an LLM tool to examine an image and suggest ways to improve the photo, so that the image classifier is more likely to make a correct guess.

## Style Guidelines:

- Primary color: Light teal (#94D3AC), evoking nature, freshness, and growth, reflecting the app's image classification capabilities.
- Background color: Soft, off-white (#F2F4F3), providing a clean and neutral backdrop that ensures comfortable readability.
- Accent color: Muted orange (#D3A294), for call-to-action buttons, complementing the green and adding a touch of warmth.
- Font pairing: 'Poppins' (sans-serif) for headlines, providing a geometric, fashionable feel; 'PT Sans' (sans-serif) for body text, ensuring readability.
- Code font: 'Source Code Pro' for displaying file or directory paths related to images or other information, if needed.
- Simple, line-based icons representing each image category (Food, Clothes, Animals, etc.) to allow for quick, intuitive navigation.
- Clean, card-based layout for displaying classified images and results.
- Subtle transitions and animations when switching between views or loading prediction results, to enhance user experience without being distracting.