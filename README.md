CSV Runner Dashboard

Project Overview
This project is a CSV Runner Dashboard built using Next.js and shadcn/ui.  
Users can upload a CSV file containing date, person, and miles run columns.  
The dashboard parses the CSV, validates the data, computes summary metrics (average, min, max, total), and visualizes the data with charts and tables.

Key Features:
- Upload CSV and validate headers and values
- Show overall metrics (avg, min, max, total)
- Show per-person stats (avg, min, max, total)
- Visualize miles per person with a bar chart
- Error handling for invalid CSV input



Assumptions
- CSV must contain headers: date, person, miles (case-sensitive)
- miles column must be numeric
- No backend/database is required; all data is handled in the browser
- Date format in CSV is YYYY-MM-DD



Prerequisites
- Node.js v20+  
- npm v10+  
- Modern web browser (Chrome, Edge, Firefox)



Setup

1. Clone the repository:
git clone <your-repo-url>
cd csv-runner-dashboard


2. Install dependencies:
npm install


Run & Verify

1. Start the development server:

npm run dev


2. Open your browser and navigate to:

http://localhost:3000

3. Upload a CSV file (example provided below).

Sample CSV (sample.csv):

date,person,miles
2025-11-01,Rajesh,5
2025-11-02,Rajesh,3
2025-11-02,Neha,4
2025-11-03,Neha,6

4. Verify:

- Overall metrics display correctly
- Per-person table shows average, min, max, total
- Bar chart visualizes miles per person
- Invalid CSV triggers error alert


Features & Limitations

What works:

- CSV parsing with validation
- Overall & per-person metrics
- Bar chart visualization
- Error handling for missing headers or invalid numbers

Known Limitations / Future Improvements:

- No persistent data storage (refresh clears dashboard)
- No filtering or sorting options
- Mobile responsiveness can be improved
- Could add export metrics to CSV or PDF


Notes on Architecture

Folder Structure:


app/
 components/
    CSVUploader.jsx   
    Dashboard.jsx    
    Charts.jsx        
 utils/
    parseCSV.js     
 page.js             


State / Data Flow:
- CSVUploader.jsx → parses CSV → sends data to parent (page.js)
- Dashboard.jsx → computes overall and per-person metrics
- harts.jsx → visualizes per-person miles


Accessibility & UI

- Focusable file input with clear label
- Tables with proper headings
- Bar chart has labeled axes
- ShadCN Cards used for spacing, contrast, and typography
