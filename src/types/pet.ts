// src/types/samplePetData.ts

export interface PetInfoItem {
  label: string;
  value: string;
}

export interface PetProfileType {
  id: string;
  name: string;
  age: string;
  location: string;
  images: string[];
  videoUrl?: string;
  details: {
    health: PetInfoItem[];
    diet: PetInfoItem[];
    nature: PetInfoItem[];
    type: PetInfoItem[];
    owner: PetInfoItem[];
  };
}

const samplePetData: PetProfileType[] = [
  {
    id: "1",
    name: "Bruno",
    age: "1yr 3mo",
    location: "Delhi, India",
    images: [
      "src/images/IMG_3582.JPG",
      "src/images/IMG_3588.JPG",
    ],
    videoUrl: "/videos/bruno_home.mp4",
    details: {
      health: [
        { label: "Vaccinated", value: "Yes" },
        { label: "Neutered", value: "Yes" },
        { label: "Medical History", value: "Healthy" },
        { label: "Deworming Status", value: "Done" },
        { label: "Vet Visit Frequency", value: "Rare" }
      ],
      diet: [
        { label: "Preffered Food", value: "Packaged" },
        { label: "Feeding Schedule", value: "Twice a day" },
        { label: "Favourite Treats", value: "Temptation" },
        { label: "Water Intake", value: "Average" },
        { label: "Excercise Requirement", value: "Medium" },
      ],
      nature: [
        { label: "Temperament", value: "Playful" },
        { label: "Good with kids", value: "Yes" },
        { label: "Comfortable around other pets", value: "Social with other pets" },
        { label: "Litter Trained", value: "Yes" },
        { label: "Noise Sensitivity", value: "Calm" },
      ],
      type: [
        { label: "Pet Type", value: "Cat" },
        { label: "Color & Coat", value: "Golden" },
        { label: "Size", value: "medium" },
        { label: "Current Home", value: "Flat" }
      ],
      owner: [
        { label: "Owner Name", value: "Nishant Shandilya" },
        { label: "Location", value: "Patparganj, Delhi" },
        { label: "Availability", value: "In Evening hours" }
      ]
    }
  },
  {
    id: "2",
    name: "Misty",
    age: "3mo",
    location: "Mumbai, India",
    images: [
      "/images/misty1.jpg",
      "/images/misty2.jpg"
    ],
    videoUrl: "/videos/misty_room.mp4",
    details: {
      health: [
        { label: "Vaccinated", value: "Yes" },
        { label: "Neutered", value: "Yes" }
      ],
      diet: [
        { label: "Preffered Food", value: "Packaged" },
        { label: "Feeding Schedule", value: "Twice a day" },
        { label: "Favourite Treats", value: "Temptation" },
        { label: "Water Intake", value: "Average" },
        { label: "Excercise Requirement", value: "Medium" },
      ],
      nature: [
        { label: "Temperament", value: "Playful" },
        { label: "Good with kids", value: "Yes" },
        { label: "Comfortable around other pets", value: "Social with other pets" },
        { label: "Litter Trained", value: "Yes" },
        { label: "Noise Sensitivity", value: "Calm" },
      ],
      type: [
        { label: "Pet Type", value: "Cat" },
        { label: "Color & Coat", value: "Golden" },
        { label: "Pet Size", value: "small" },
        { label: "Current Home Type", value: "Flat" }
      ],
      owner: [
        { label: "Owner Name", value: "Alok Mishra" },
        { label: "Location", value: "Karol Bagh, Delhi" },
        { label: "Availability", value: "In Morning hours" }
      ]
    }
  },
  {
    id: "3",
    name: "Maggie",
    age: "2yr",
    location: "Delhi, India",
    images: [
      "/images/misty1.jpg",
      "/images/misty2.jpg"
    ],
    videoUrl: "/videos/misty_room.mp4",
    details: {
      health: [
        { label: "Vaccinated", value: "Yes" },
        { label: "Neutered", value: "Yes" }
      ],
      diet: [
        { label: "Preffered Food", value: "Packaged" },
        { label: "Feeding Schedule", value: "Twice a day" },
        { label: "Favourite Treats", value: "Temptation" },
        { label: "Water Intake", value: "Average" },
        { label: "Excercise Requirement", value: "Medium" },
      ],
      nature: [
        { label: "Temperament", value: "Playful" },
        { label: "Good with kids", value: "Yes" },
        { label: "Comfortable around other pets", value: "Social with other pets" },
        { label: "Litter Trained", value: "Yes" },
        { label: "Noise Sensitivity", value: "Calm" },
      ],
      type: [
        { label: "Pet Type", value: "Cat" },
        { label: "Color & Coat", value: "Golden" },
        { label: "Pet Size", value: "small" },
        { label: "Current Home Type", value: "Flat" }
      ],
      owner: [
        { label: "Owner Name", value: "Pramod Singh" },
        { label: "Location", value: "Karol Bagh, Delhi" },
        { label: "Availability", value: "Anytime" }
      ]
    }
  }
];

export default samplePetData;
