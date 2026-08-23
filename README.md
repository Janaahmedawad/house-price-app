

````markdown

\# House Price Prediction App



A full-stack machine learning application that predicts house prices based on property characteristics.



The project combines a trained machine learning model, a FastAPI backend, and a React frontend to provide an end-to-end house price prediction system.



\## Overview



The application allows users to enter property information such as:



\- Location

\- Carpet area

\- Floor number

\- Number of bathrooms

\- Number of balconies

\- Furnishing status

\- Transaction type

\- Ownership type

\- Facing direction



The React frontend sends the property information to the FastAPI backend. The backend preprocesses the input, loads the trained Random Forest model, and returns the predicted house price.



\## Architecture



```text

User

&#x20; │

&#x20; ▼

React Frontend

&#x20; │

&#x20; │ POST /predict

&#x20; ▼

FastAPI Backend

&#x20; │

&#x20; ▼

Input Preprocessing

&#x20; │

&#x20; ▼

Random Forest Model

&#x20; │

&#x20; ▼

Predicted House Price

&#x20; │

&#x20; ▼

React Result Page

````



\## Tech Stack



\### Machine Learning



\* Python

\* pandas

\* NumPy

\* scikit-learn

\* Joblib

\* Jupyter Notebook



\### Backend



\* FastAPI

\* Pydantic

\* Uvicorn

\* pytest

\* Python



\### Frontend



\* React

\* TypeScript

\* Vite

\* React Router



\### Deployment / Storage



\* GitHub for source code

\* Kaggle for the original dataset

\* Hugging Face Hub for the trained model



\## Project Structure



```text

house-price-project/

│

├── backend/

│   ├── app/

│   │   ├── api/

│   │   │   └── routes/

│   │   │       └── prediction.py

│   │   ├── core/

│   │   │   ├── config.py

│   │   │   └── model.py

│   │   ├── schemas/

│   │   │   └── prediction.py

│   │   ├── services/

│   │   │   ├── inference.py

│   │   │   └── preprocessing.py

│   │   ├── utils/

│   │   │   └── logging\_config.py

│   │   └── main.py

│   │

│   ├── models/

│   │   └── house\_price.pkl # downloaded separately from Hugging Face

│   │

│   ├── tests/

│   │   └── test\_prediction.py

│   │

│   ├── requirements.txt

│   └── pytest.ini

│

├── frontend/

│   ├── src/

│   │   ├── api/

│   │   ├── components/

│   │   ├── data/

│   │   ├── pages/

│   │   └── types/

│   ├── package.json

│   └── .env.example

│

├── notebooks/

│   ├── house\_price\_model.ipynb

│   └── locations.json

│

├── .gitignore

└── README.md

├── screenshots/

│   ├── prediction-form.png

│   └── prediction-result.png

```



\## Dataset



The project uses the House Price dataset available on Kaggle:



\[https://www.kaggle.com/datasets/juhibhojani/house-price](https://www.kaggle.com/datasets/juhibhojani/house-price)



\### Download Instructions



1\. Open the Kaggle dataset page.

2\. Download the dataset CSV.

3\. Place the CSV file inside the `notebooks/` directory.

4\. Open `notebooks/house\_price\_model.ipynb`.

5\. Run the notebook from top to bottom.



The raw CSV dataset is not included in this repository because it is large.



\## Machine Learning Model



The project compares multiple regression models and uses a Random Forest based model as the final model.



The final trained model is exported using Joblib as:



```text

house\_price.pkl

```



Because the model file is approximately 473 MB, it is not stored in the GitHub repository.



The trained model is hosted on Hugging Face:



\[https://huggingface.co/Janaahmedd/house-price-model](https://huggingface.co/Janaahmedd/house-price-model)



\### Download the Model



After cloning the repository, download `house\_price.pkl` from the Hugging Face repository and place it at:



```text

backend/models/house\_price.pkl

```



The backend expects the model at this exact location.



\## Model Performance



Three regression models were compared on the test set:



| Model | MAE | RMSE | R² |

|---|---:|---:|---:|

| Random Forest - Log Target | 938,494.0 | 3,067,588.0 | 0.946838 |

| Random Forest - Raw Target | 967,726.7 | 3,463,452.0 | 0.932231 |

| Linear Regression | 4,169,118.0 | 6,668,252.0 | 0.748792 |



The final selected model is \*\*Random Forest - Log Target\*\*, which achieved the highest R² score (0.946838) and the lowest MAE and RMSE among the compared models.



\## Backend Setup



\### 1. Clone the repository



```bash

git clone https://github.com/Janaahmedawad/house-price-app.git

cd house-price-app

```



\### 2. Create a virtual environment



From the project root:



```bash

python -m venv .venv

```



\### 3. Activate the virtual environment



\#### Windows PowerShell



```powershell

.venv\\Scripts\\Activate.ps1

```



\#### Windows Command Prompt



```cmd

.venv\\Scripts\\activate

```



\### 4. Install backend dependencies



```powershell

cd backend

pip install -r requirements.txt

```



\### 5. Download the model



Download `house\_price.pkl` from:



\[https://huggingface.co/Janaahmedd/house-price-model](https://huggingface.co/Janaahmedd/house-price-model)



Place it here:



```text

backend/models/house\_price.pkl

```



\### 6. Configure the backend



The backend uses the following environment variable:



| Variable       | Description         | Default                 |

| -------------- | ------------------- | ----------------------- |

| `FRONTEND\_URL` | URL allowed by CORS | `http://localhost:5173` |



Create a `.env` file inside `backend/` if you want to override the default:



```env

FRONTEND\_URL=http://localhost:5173

```



\### 7. Start the backend



From the `backend/` directory:



```powershell

uvicorn app.main:app --reload

```



The API will be available at:



```text

http://localhost:8000

```



FastAPI documentation:



```text

http://localhost:8000/docs

```



\## API Reference



\### GET /health



Checks whether the API is running.



Example:



```bash

curl http://localhost:8000/health

```



Response:



```json

{

&#x20; "status": "ok"

}

```



\### POST /predict



Returns a predicted house price.



Example request:



```bash

curl -X POST "http://localhost:8000/predict" ^

&#x20; -H "Content-Type: application/json" ^

&#x20; -d "{\\"location\\":\\"Mumbai\\",\\"carpet\_area\_sqft\\":1000,\\"floor\_num\\":5,\\"bathroom\_num\\":2,\\"balcony\_num\\":1,\\"Furnishing\\":\\"Semi-Furnished\\",\\"Transaction\\":\\"Resale\\",\\"Ownership\\":\\"Freehold\\",\\"facing\\":\\"East\\"}"

```



Example response:



```json

{

&#x20; "predicted\_price": 18167165

}

```



The exact prediction depends on the input property characteristics.



\## Frontend Setup



Open a new terminal window.



From the project root:



```powershell

cd frontend

```



Install dependencies:



```powershell

npm install

```



\### Environment Variables



The frontend uses:



| Variable            | Description                     | Default                 |

| ------------------- | ------------------------------- | ----------------------- |

| `VITE\_API\_BASE\_URL` | Base URL of the FastAPI backend | `http://localhost:8000` |



Create a `.env` file inside `frontend/`:



```env

VITE\_API\_BASE\_URL=http://localhost:8000

```



\### Start the frontend



```powershell

npm run dev

```



The application will normally be available at:



```text

http://localhost:5173

```



\## Production Build



To verify that the frontend builds successfully:



```powershell

npm run build

```



A successful build generates the production files in:



```text

frontend/dist/

```



The `dist/` directory is excluded from Git.



\## Running Tests



From the `backend/` directory:



```powershell

pytest

```



\## End-to-End Usage



1\. Start the FastAPI backend.

2\. Start the React frontend.

3\. Open the frontend in the browser.

4\. Enter the property information.

5\. Click \*\*Predict Price\*\*.

6\. The frontend sends the request to `/predict`.

7\. The backend preprocesses the input.

8\. The trained Random Forest model generates the prediction.

9\. The predicted price is displayed on the result page.



\## Screenshots



\### Prediction Form



!\[Prediction Form](screenshots/prediction-form.png)



\### Prediction Result



!\[Prediction Result](screenshots/prediction-result.png)



\## Model and Dataset Files



The following large files are intentionally excluded from GitHub:



\* Raw dataset CSV

\* `\*.pkl` model files

\* Python virtual environment

\* Node.js dependencies

\* Frontend build output



The dataset can be downloaded from Kaggle and the trained model can be downloaded from Hugging Face.



\## Repository



GitHub:



\[https://github.com/Janaahmedawad/house-price-app](https://github.com/Janaahmedawad/house-price-app)



Hugging Face Model:



\[https://huggingface.co/Janaahmedd/house-price-model](https://huggingface.co/Janaahmedd/house-price-model)



Dataset:



\[https://www.kaggle.com/datasets/juhibhojani/house-price](https://www.kaggle.com/datasets/juhibhojani/house-price)



````

