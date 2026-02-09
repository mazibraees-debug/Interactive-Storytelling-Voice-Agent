from gtts import gTTS
from playsound import playsound
import speech_recognition as sr
import tempfile
import os
import time

recognizer = sr.Recognizer()

def speak(text):
    """Speak text using gTTS + playsound safely on Windows"""
    # Create a unique temp file
    with tempfile.NamedTemporaryFile(delete=False, suffix=".mp3") as fp:
        temp_file = fp.name
    try:
        tts = gTTS(text=text, lang='en')
        tts.save(temp_file)
        playsound(temp_file)
        time.sleep(0.3)
    finally:
        # Delete temp file manually
        if os.path.exists(temp_file):
            os.remove(temp_file)

def listen():
    """Listen and convert speech to text"""
    while True:
        try:
            with sr.Microphone() as source:
                print("Listening...")
                recognizer.adjust_for_ambient_noise(source, duration=0.5)
                audio = recognizer.listen(source, timeout=5, phrase_time_limit=5)
            text = recognizer.recognize_google(audio)
            print(f"You said: {text}")
            return text.lower()
        except sr.UnknownValueError:
            print("Sorry, I did not understand. Please repeat.")
            speak("Sorry, I did not understand. Please repeat.")
        except sr.RequestError:
            print("Speech service is unavailable.")
            speak("Speech service is unavailable.")
            return ""
        except sr.WaitTimeoutError:
            print("No speech detected. Please speak.")
            speak("No speech detected. Please speak.")
