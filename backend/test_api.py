import requests

url = "http://127.0.0.1:5000/analyze"

image_path = "test.jpg"

data = {
    "age": "24",
    "gender": "female",
    "skin_sensitivity": "yes",
    "pregnancy": "no",
    "main_goal": "redness control and balanced routine"
}

with open(image_path, "rb") as image_file:
    files = {
        "image": image_file
    }

    response = requests.post(url, files=files, data=data)

print(response.json())