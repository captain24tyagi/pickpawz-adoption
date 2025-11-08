export type Message = {
  id: number;
  text: string;
  sender: "me" | "them";
  time: string;
  fileUrl?: string; // optional
  fileType?: string; // optional
};


export const conversationalData: {
    id: number;
    petName: string;
    petImage: string;
    messages: Message[];
}[] = [
    {
    id: 1,
    petName: "Bella",
    petImage: "https://placedog.net/200/200?id=1",
    messages: [
      { id: 1, text: "Hey! Is Bruno still available?", sender: "me", time: "10:20 AM" },
      { id: 2, text: "Yes! He's super friendly and waiting for adoption.", sender: "them", time: "10:21 AM" },
    ],
  },
  {
    id: 2,
    petName: "Max",
    petImage: "https://placedog.net/200/200?id=2",
    messages: [
      { id: 1, text: "Hi! Can I visit Max tomorrow?", sender: "me", time: "09:00 AM" },
      { id: 2, text: "Sure! We’ll be available after 4 PM.", sender: "them", time: "09:05 AM" },
    ],
  },
  {
    id: 3,
    petName: "Charlie",
    petImage: "https://placedog.net/200/200?id=3",
    messages: [
      { id: 1, text: "Hey! Is Charlie still available?", sender: "me", time: "10:20 AM" },
      { id: 2, text: "Yes! He's super friendly and waiting for adoption.", sender: "them", time: "10:21 AM" },
    ],
  },
  {
    id: 4,
    petName: "Luna",
    petImage: "https://placedog.net/200/200?id=4",
    messages: [
      { id: 1, text: "Hi! Can I visit Luna tomorrow?", sender: "me", time: "09:00 AM" },
      { id: 2, text: "Sure! We’ll be available after 4 PM.", sender: "them", time: "09:05 AM" },
    ],
  },
]