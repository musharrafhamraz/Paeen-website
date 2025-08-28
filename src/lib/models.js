import * as yup from 'yup';

// Participant data model for STEM & Robotics BootCamp
export const participantSchema = yup.object({
  sno: yup.number().required('Serial number is required'),
  nameOfStudent: yup.string().required('Student name is required').min(2, 'Student name must be at least 2 characters'),
  gender: yup.string().required('Gender is required').oneOf(['Male', 'Female', 'Other']),
  age: yup.number().required('Age is required').min(5, 'Age must be at least 5').max(25, 'Age must be 25 or younger'),
  class: yup.string().required('Class is required'),
  whatsapp: yup.string().required('WhatsApp number is required').matches(/^\+?[\d\s\-\(\)]+$/, 'Please enter a valid WhatsApp number'),
  jkName: yup.string().required('JK Name is required'),
  schoolName: yup.string().required('School name is required'),
  // Attendance tracking for 6 days
  day1: yup.string().oneOf(['P', 'A', ''], 'Must be P (Present) or A (Absent)').default(''),
  day2: yup.string().oneOf(['P', 'A', ''], 'Must be P (Present) or A (Absent)').default(''),
  day3: yup.string().oneOf(['P', 'A', ''], 'Must be P (Present) or A (Absent)').default(''),
  day4: yup.string().oneOf(['P', 'A', ''], 'Must be P (Present) or A (Absent)').default(''),
  day5: yup.string().oneOf(['P', 'A', ''], 'Must be P (Present) or A (Absent)').default(''),
  day6: yup.string().oneOf(['P', 'A', ''], 'Must be P (Present) or A (Absent)').default(''),
  // Additional fields for camp management
  campVenue: yup.string().default(''),
  startingDate: yup.date().default(() => new Date()),
  endingDate: yup.date().default(() => new Date()),
  registrationDate: yup.date().default(() => new Date()),
  status: yup.string().default('Registered').oneOf(['Registered', 'Confirmed', 'Cancelled', 'Completed'])
});

// Excel column mapping for STEM & Robotics BootCamp
export const excelColumns = [
  { header: 'SNO', key: 'sno' },
  { header: 'Name of Student', key: 'nameOfStudent' },
  { header: 'Gender', key: 'gender' },
  { header: 'Age', key: 'age' },
  { header: 'Class', key: 'class' },
  { header: 'WhatsApp', key: 'whatsapp' },
  { header: 'JK Name', key: 'jkName' },
  { header: 'School Name', key: 'schoolName' },
  { header: 'Day1', key: 'day1' },
  { header: 'Day2', key: 'day2' },
  { header: 'Day3', key: 'day3' },
  { header: 'Day4', key: 'day4' },
  { header: 'Day5', key: 'day5' },
  { header: 'Day6', key: 'day6' }
];

// Generate unique serial number
export const generateSerialNumber = (existingParticipants) => {
  if (!existingParticipants || existingParticipants.length === 0) {
    return 1;
  }
  const maxSno = Math.max(...existingParticipants.map(p => p.sno || 0));
  return maxSno + 1;
};

// Camp venue options
export const campVenues = [
  'Main Campus',
  'Science Lab',
  'Computer Lab',
  'Robotics Workshop',
  'AKLEB Center'
];

// Class options
export const classOptions = [
  'Class 1', 'Class 2', 'Class 3', 'Class 4', 'Class 5',
  'Class 6', 'Class 7', 'Class 8', 'Class 9', 'Class 10',
  'Class 11', 'Class 12', 'College', 'University'
];
