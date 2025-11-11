import Papa from "papaparse";

export function parseCSV(file) {
  return new Promise((resolve, reject) => {
    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      error: () => reject("Unable to read file"), // PapaParse errors
      complete: (result) => {
        const { data } = result;

        if (!data || data.length === 0) {
          return reject("CSV is empty");
        }

        // Validate headers
        const headers = Object.keys(data[0]);
        const validHeaders = ["date", "person", "miles"];
        const isValid = validHeaders.every((h) => headers.includes(h));
        if (!isValid) {
          return reject("Invalid headers. Must be: date, person, miles");
        }

        // Validate each row
        for (let i = 0; i < data.length; i++) {
          const row = data[i];
          const date = row.date?.trim();
          const person = row.person?.trim();
          const miles = row.miles?.trim();

          if (!date || !person || !miles) {
            return reject(`Row ${i + 2} is missing a value`);
          }

          if (isNaN(parseFloat(miles))) {
            return reject(`Row ${i + 2} has invalid miles value`);
          }
        }

        // All good, convert miles to numbers
        const formatted = data.map((row) => ({
          date: row.date.trim(),
          person: row.person.trim(),
          miles: parseFloat(row.miles),
        }));

        resolve(formatted);
      },
    });
  });
}
