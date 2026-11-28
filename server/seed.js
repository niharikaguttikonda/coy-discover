// Builds the initial database: 36 mock profiles + which of them already liked "you".
// "likedMe" is SERVER-ONLY. It is never sent to the client (that is Coy's core promise).
const NAMES = ['Aarav','Ananya','Vihaan','Diya','Arjun','Isha','Kabir','Meera','Rohan','Saanvi','Aditya','Kavya','Ishaan','Riya','Dev','Tara','Neil','Anika','Karan','Sara','Veer','Myra','Reyansh','Pooja','Yash','Nisha','Aryan','Sneha','Dhruv','Priya','Rahul','Aditi','Siddharth','Naina','Manav','Simran'];
const PLACES = ['IIT Delhi','Delhi University','Christ University, Bengaluru','BITS Pilani','Mumbai','Pune','Hyderabad','Gurgaon','NIT Trichy','Chennai','Jaipur','Kolkata'];
const INTERESTS = ['Music','Travel','Cricket','Coding','Anime','Photography','Cooking','Gym','Movies','Books','Dancing','Gaming','Coffee','Hiking','Art','Football','Standup comedy','Chai'];
const BIOS = [
  'Will trade playlists for good chai.',
  'Professional overthinker, amateur chef.',
  'Always up for a spontaneous road trip.',
  'Debugging code by day, stargazing by night.',
  'Looking for someone to split dessert with.',
  'Dog person. Sunday-morning-cricket person.',
  'Ask me about my favourite book.',
  'Weekend hiker, weekday coffee addict.',
  'Can quote every comedy movie ever made.',
  'Learning guitar. Be kind to my neighbours.'
];

module.exports = function seed() {
  const profiles = NAMES.map((name, i) => ({
    id: i + 1,
    name,
    age: 19 + (i % 8),
    photo: `/api/avatar/${i + 1}`,
    bio: BIOS[i % BIOS.length],
    place: PLACES[i % PLACES.length],
    interests: [0, 1, 2].map((k) => INTERESTS[(i * 3 + k * 5) % INTERESTS.length])
  }));
  // Every 3rd profile has already liked the logged-in user (12 of 36) -> easy to demo a match.
  const likedMe = profiles.filter((p) => p.id % 3 === 0).map((p) => p.id);
  return { profiles, likedMe, swipes: [], matches: [] };
};