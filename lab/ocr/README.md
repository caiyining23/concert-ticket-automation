# Offline OCR evaluation

This independent lab evaluates ordinary printed seat labels, not website verification challenges. It generates local labeled images and uses Tesseract to measure exact-match accuracy and inference latency. No network, browser integration, or third-party images.

Install Python Pillow and the Tesseract executable (on macOS: brew install tesseract). Run python3 -m pip install Pillow, then python3 lab/ocr/evaluate.py. Results are measured on the machine running the script.
