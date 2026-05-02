import xlsx from 'xlsx';

const FILE_PATH = './hr.xlsx';

export function readExcel() {
  try {
    const workbook = xlsx.readFile(FILE_PATH);
    const sheetName = workbook.SheetNames[0];
    const sheet = workbook.Sheets[sheetName];
    // Use header: "A" to map columns explicitly to A, B, C, D, E, F
    // This makes it resilient against header name variations
    return xlsx.utils.sheet_to_json(sheet, { header: "A", defval: '' });
  } catch (error) {
    console.error(`Error reading Excel file: ${error.message}`);
    return [];
  }
}

export function writeExcel(data) {
  try {
    const newWorkbook = xlsx.utils.book_new();
    // Use skipHeader: true because data already contains the header row at index 0
    const newSheet = xlsx.utils.json_to_sheet(data, { header: ["A", "B", "C", "D", "E", "F"], skipHeader: true });
    xlsx.utils.book_append_sheet(newWorkbook, newSheet, 'Sheet1');
    xlsx.writeFile(newWorkbook, FILE_PATH);
  } catch (error) {
    console.error(`Error writing to Excel file: ${error.message}`);
  }
}
