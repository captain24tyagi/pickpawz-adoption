// src/utils/getIconByLabel.ts
import {
  Vaccines,
  Pets,
  MonitorHeart,
  Palette,
  HealthAndSafety,
  Psychology,
  ChildCare,
  Shield,
  Fastfood,
  WaterDrop,
  FitnessCenter,
  VolumeUp,
  MedicalInformation,
  Medication,
  LocalHospital,
  AccessTime,
  Icecream,
  CrueltyFree,
  Done,
  Straighten,
  Home,
  LocationPin,
  WorkHistory,
  Diversity1,
  Castle,
  MonetizationOn,
  Favorite,
  WbShade,
  EmojiObjects,
  Contacts,
  Person,
  Tour,
  Villa,
} from "@mui/icons-material";

import { type SvgIconProps } from "@mui/material";

const getIconByLabel = (label: string): React.ElementType<SvgIconProps> | null => {
  const normalized = label.toLowerCase();

  if (normalized.includes("vaccinated") || normalized.includes("vaccination")) return Vaccines;
  if (normalized.includes("neuter") || normalized.includes("neutered")) return HealthAndSafety;
  if (normalized.includes("medical") || normalized.includes("medicalHistory")) return MedicalInformation; 
  if (normalized.includes("deworming") || normalized.includes("dewormingStatus")) return Medication;
  if (normalized.includes("vet") || normalized.includes("vetVisitFrequency")) return LocalHospital;
  if (normalized.includes("knowledge") || normalized.includes("knowledge")) return EmojiObjects;
  if (normalized.includes("pet") || normalized.includes("type")) return Pets;
  if (normalized.includes("size") || normalized.includes("size")) return Straighten;
  if (normalized.includes("home") || normalized.includes("homeType")) return Home;
  if (normalized.includes("owner") || normalized.includes("name")) return MonitorHeart;
  if (normalized.includes("location") || normalized.includes("location")) return LocationPin;
  if (normalized.includes("availability") || normalized.includes("availability")) return WorkHistory ;
  if (normalized.includes("litter") || normalized.includes("trained")) return Done;
  if (normalized.includes("color") || normalized.includes("coat")) return Palette;
  if (normalized.includes("kids")) return ChildCare;
  if (normalized.includes("temperament") || normalized.includes("psychology")) return Psychology;
  if (normalized.includes("comfortable") || normalized.includes("comfortable")) return CrueltyFree;
  if (normalized.includes("food") || normalized.includes("prefferedFood")) return Fastfood;
  if (normalized.includes("schedule") || normalized.includes("feedingSchedule")) return AccessTime;
  if (normalized.includes("treats") || normalized.includes("favouriteTreats")) return Icecream;
  if (normalized.includes("water") || normalized.includes("waterIntake")) return WaterDrop;
  if (normalized.includes("excercise") || normalized.includes("fitness")) return FitnessCenter;
  if (normalized.includes("noise") || normalized.includes("sensitivity")) return VolumeUp;
  if (normalized.includes("protection") || normalized.includes("safety")) return Shield;

  if (normalized.includes("Occupation") || normalized.includes("occupation")) return WorkHistory;
  if (normalized.includes("Family") || normalized.includes("family")) return Diversity1;
  if (normalized.includes("stay") || normalized.includes("stay")) return Villa;
  if (normalized.includes("outdoor") || normalized.includes("space")) return Castle;
  if (normalized.includes("owned") || normalized.includes("before")) return CrueltyFree;
  if (normalized.includes("expenses") || normalized.includes("expenses")) return MonetizationOn;
  if (normalized.includes("breed") || normalized.includes("breed")) return Favorite;
  if (normalized.includes("adopt") || normalized.includes("adopt")) return WbShade;
  if (normalized.includes("contact") || normalized.includes("contact")) return Contacts;
  if (normalized.includes("caretaker") || normalized.includes("alternative")) return Person;
  if (normalized.includes("visits") || normalized.includes("visits")) return Tour;

  return null;
};

export default getIconByLabel;
