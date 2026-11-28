import { Doctor, MedicineReminder, UserProfile } from "../types";

export const DOCTORS_LIST: Doctor[] = [
  {
    id: "doc-meera-patel",
    name: "Dr. Meera Patel",
    specialty: {
      gu: "જનરલ ફિઝિશિયન અને ફેમિલી ડોક્ટર",
      hi: "जनरल फ़िज़िशियन एवं फ़ैमिली डॉक्टर",
      en: "General Physician & Family Medicine",
    },
    clinic: {
      gu: "આરોગ્ય સેવા ક્લિનિક, નવરંગપુરા",
      hi: "आरोग्य सेवा क्लिनिक, नवरंगपुरा",
      en: "Arogya Seva Clinic, Navrangpura",
    },
    city: "Ahmedabad",
    languages: ["Gujarati", "Hindi", "English"],
    experienceYears: 14,
    feeInr: 300,
    modes: ["clinic", "video"],
    avatar: "/src/assets/images/doctor_avatar_female_1795846511565.jpg",
    nextSlots: ["09:30 AM", "11:00 AM", "04:30 PM", "06:00 PM"],
  },
  {
    id: "doc-rajesh-desai",
    name: "Dr. Rajesh Desai",
    specialty: {
      gu: "ડાયાબિટીસ અને બીપી નિષ્ણાત",
      hi: "डायबिटीज़ और बीपी विशेषज्ञ",
      en: "Internal Medicine & Diabetes Care",
    },
    clinic: {
      gu: "સદભાવના હેલ્થ સેન્ટર, અડાજણ",
      hi: "सद्भावना हेल्थ सेंटर, अडाजण",
      en: "Sadbhavna Health Center, Adajan",
    },
    city: "Surat",
    languages: ["Gujarati", "Hindi", "English"],
    experienceYears: 18,
    feeInr: 400,
    modes: ["clinic", "video"],
    avatar: "/src/assets/images/doctor_avatar_male_1795846512431.jpg",
    nextSlots: ["10:00 AM", "12:15 PM", "05:00 PM", "07:00 PM"],
  },
  {
    id: "doc-kavita-sharma",
    name: "Dr. Kavita Sharma",
    specialty: {
      gu: "બાળકો અને મહિલા આરોગ્ય",
      hi: "बाल एवं महिला स्वास्थ्य विशेषज्ञ",
      en: "Pediatrics & Women's Health",
    },
    clinic: {
      gu: "મમતા કોમ્યુનિટી કેર, અલકાપુરી",
      hi: "ममता कम्युनिटी केयर, अलकापुरी",
      en: "Mamta Community Care, Alkapuri",
    },
    city: "Vadodara",
    languages: ["Hindi", "Gujarati", "English"],
    experienceYears: 11,
    feeInr: 350,
    modes: ["clinic", "video"],
    avatar: "/src/assets/images/doctor_avatar_female_1795846511565.jpg",
    nextSlots: ["10:30 AM", "01:00 PM", "04:00 PM", "06:30 PM"],
  },
  {
    id: "doc-harish-joshi",
    name: "Dr. Harish Joshi",
    specialty: {
      gu: "વડીલ સંભાળ અને હૃદય આરોગ્ય",
      hi: "वरिष्ठ नागरिक एवं हृदय देखभाल",
      en: "Senior Care & Preventive Cardiology",
    },
    clinic: {
      gu: "જીવનદીપ ગ્રામીણ ક્લિનિક, આણંદ",
      hi: "जीवनदीप ग्रामीण क्लिनिक, आणंद",
      en: "Jeevandeep Community Clinic, Anand",
    },
    city: "Anand",
    languages: ["Gujarati", "Hindi"],
    experienceYears: 21,
    feeInr: 250,
    modes: ["clinic", "video"],
    avatar: "/src/assets/images/doctor_avatar_male_1795846512431.jpg",
    nextSlots: ["09:00 AM", "11:30 AM", "03:30 PM", "05:30 PM"],
  },
];

export const DEFAULT_MEDICINES: MedicineReminder[] = [
  {
    id: "med-1",
    name: "Metformin 500mg",
    dosage: "1 Tablet",
    time: "08:30",
    mealTiming: "after_meal",
    notes: "Take with water after breakfast",
    takenToday: false,
  },
  {
    id: "med-2",
    name: "Amlodipine 5mg",
    dosage: "1 Tablet",
    time: "20:00",
    mealTiming: "after_meal",
    notes: "Blood pressure evening dose",
    takenToday: false,
  },
];

export const DEFAULT_PROFILE: UserProfile = {
  name: "Rameshbhai Patel",
  age: "66",
  location: "Anand, Gujarat",
  bloodGroup: "O+",
  conditions: "Type 2 Diabetes, Mild Hypertension",
  allergies: "None known",
  emergencyContactName: "Neha Patel",
  emergencyContactRelation: "Daughter",
  emergencyContactPhone: "+91 98250 11223",
};
