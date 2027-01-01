export const roles = [
  'Frontend Developer',
  'Backend Developer',
  'Full Stack Developer',
  'Software Tester',
  'Data Analyst',
  'UI/UX Designer',
];
export interface ApplicationData {
  personalInformation: {
    fullName: string;
    email: string;
    phone: string;
    dateOfBirth: string;
    gender: string;
    address: string;
    city: string;
    pinCode: string;
  };
  educationalInformation: {
    qualification: string;
    specialization: string;
    collegeName: string;
    graduationYear: number;
    percentage: number;
  };
  professionalInformation: {
    jobRole: string;
    experienceType: string;
    yearsOfExperience?: number;
    previousCompany?: string;
    expectedSalary: number;
    preferredLocation: string;
    noticePeriod?: string;
  };
  accountInformation: { username: string; terms: boolean };
  skills: { skillName: string; proficiency: string }[];
  projects: { title: string; technologies: string; description: string; githubUrl: string }[];
}
export interface Application extends ApplicationData {
  id: number;
}
