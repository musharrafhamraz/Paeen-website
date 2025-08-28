import * as XLSX from 'xlsx';
import { excelColumns } from './models';

// Export participants data to Excel matching the STEM & Robotics BootCamp template
export const exportToExcel = (participants, filename = 'Camp_Participants') => {
  try {
    // Prepare data for Excel export
    const excelData = participants.map(participant => {
      const row = {};
      
      // Map each field to the correct Excel column
      excelColumns.forEach(column => {
        let value = participant[column.key];
        
        // Handle special cases
        if (column.key === 'sno') {
          row[column.header] = value || '';
        } else if (column.key === 'age') {
          row[column.header] = value || '';
        } else if (column.key.startsWith('day')) {
          // Attendance fields - show P/A or empty
          row[column.header] = value || '';
        } else if (column.key === 'startingDate' || column.key === 'endingDate' || column.key === 'registrationDate') {
          // Handle Firebase Timestamp objects
          if (value && value.toDate) {
            row[column.header] = value.toDate().toLocaleDateString();
          } else if (value && value instanceof Date) {
            row[column.header] = value.toLocaleDateString();
          } else if (value && typeof value === 'string') {
            row[column.header] = new Date(value).toLocaleDateString();
          } else {
            row[column.header] = '';
          }
        } else {
          row[column.header] = value || '';
        }
      });
      
      return row;
    });

    // Create workbook and worksheet
    const workbook = XLSX.utils.book_new();
    const worksheet = XLSX.utils.json_to_sheet(excelData);

    // Set column widths for better formatting
    const columnWidths = [
      { wch: 8 },   // SNO
      { wch: 25 },  // Name of Student
      { wch: 10 },  // Gender
      { wch: 8 },   // Age
      { wch: 15 },  // Class
      { wch: 20 },  // WhatsApp
      { wch: 15 },  // JK Name
      { wch: 25 },  // School Name
      { wch: 8 },   // Day1
      { wch: 8 },   // Day2
      { wch: 8 },   // Day3
      { wch: 8 },   // Day4
      { wch: 8 },   // Day5
      { wch: 8 }    // Day6
    ];
    
    worksheet['!cols'] = columnWidths;

    // Add the worksheet to the workbook
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Participants');

    // Generate filename with current date
    const date = new Date().toISOString().split('T')[0];
    const finalFilename = `${filename}_${date}.xlsx`;

    // Save the file
    XLSX.writeFile(workbook, finalFilename);

    return true;
  } catch (error) {
    console.error('Error exporting to Excel:', error);
    throw new Error('Failed to export Excel file');
  }
};

// Import Excel data (placeholder for future functionality)
export const importFromExcel = (file) => {
  // This function can be implemented later for importing Excel data
  console.log('Import functionality not yet implemented');
  return [];
};
