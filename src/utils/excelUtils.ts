import * as XLSX from 'xlsx';
import * as path from 'path';

export interface LoginTestData {
  email: string;
  password: string;
  expectedResult: 'valid' | 'invalid';
}

export function getExcelData<T>(sheetName: string): T[] {
  const filePath = path.resolve(process.cwd(), 'testdata/testdata.xlsx');
  const workbook = XLSX.readFile(filePath);
  const sheet = workbook.Sheets[sheetName];

  if (!sheet) {
    throw new Error(
      `Sheet '${sheetName}' not found in ${filePath}. Available sheets: ${workbook.SheetNames.join(', ')}`
    );
  }

  return XLSX.utils.sheet_to_json<T>(sheet, { defval: '' });
}