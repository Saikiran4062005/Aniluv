export interface Anime {
  id: string;
  title: string;
  image: string;
  bannerImage?: string;
  synopsis: string;
  genres: string[];
  imdbRating: number;
  year: number;
  studio: string;
  trailerUrl?: string;
  episodes: number;
  status: 'Ongoing' | 'Completed' | 'Upcoming';
  popularity: number;
  characters?: Character[];
}

export interface Character {
  name: string;
  role: string;
  image: string;
}

export interface Review {
  id: string;
  animeId: string;
  author: string;
  rating: number;
  text: string;
  date: string;
  avatar?: string;
}

export const animeData: Anime[] = [
  {
    id: "1",
    title: "Attack on Titan",
    image: "https://cdn.myanimelist.net/images/anime/10/47347.jpg",
    bannerImage: "https://cdn.myanimelist.net/images/anime/1000/110531l.jpg",
    synopsis: "In a world where humanity lives within cities surrounded by enormous walls due to the Titans, gigantic humanoid beings, a young boy named Eren Yeager vows to exterminate them after a Titan brings about the destruction of his hometown and the death of his mother.",
    genres: ["Action", "Dark Fantasy", "Drama"],
    imdbRating: 9.1,
    year: 2013,
    studio: "Wit Studio / MAPPA",
    trailerUrl: "https://www.youtube.com/embed/MGRm4IzK1SQ",
    episodes: 87,
    status: "Completed",
    popularity: 98,
    characters: [
      { name: "Eren Yeager", role: "Main", image: "https://cdn.myanimelist.net/images/characters/10/216895.jpg" },
      { name: "Mikasa Ackerman", role: "Main", image: "https://cdn.myanimelist.net/images/characters/9/215563.jpg" },
      { name: "Armin Arlert", role: "Main", image: "https://cdn.myanimelist.net/images/characters/8/222593.jpg" }
    ]
  },
  {
    id: "2",
    title: "Demon Slayer",
    image: "https://cdn.myanimelist.net/images/anime/1286/99889.jpg",
    bannerImage: "https://cdn.myanimelist.net/images/anime/1286/99889l.jpg",
    synopsis: "A young boy becomes a demon slayer after his family is slaughtered and his younger sister is turned into a demon. He sets out on a dangerous journey to find a cure for his sister and avenge his family.",
    genres: ["Action", "Supernatural", "Historical"],
    imdbRating: 8.7,
    year: 2019,
    studio: "Ufotable",
    trailerUrl: "https://www.youtube.com/embed/VQGCKyvzIM4",
    episodes: 55,
    status: "Ongoing",
    popularity: 95,
    characters: [
      { name: "Tanjiro Kamado", role: "Main", image: "https://cdn.myanimelist.net/images/characters/6/386735.jpg" },
      { name: "Nezuko Kamado", role: "Main", image: "https://cdn.myanimelist.net/images/characters/2/378254.jpg" }
    ]
  },
  {
    id: "3",
    title: "Jujutsu Kaisen",
    image: "https://cdn.myanimelist.net/images/anime/1171/109222.jpg",
    bannerImage: "https://cdn.myanimelist.net/images/anime/1171/109222l.jpg",
    synopsis: "A high school student joins a secret organization of Jujutsu Sorcerers to kill a powerful Curse after becoming the host of a powerful demon.",
    genres: ["Action", "Supernatural", "School"],
    imdbRating: 8.6,
    year: 2020,
    studio: "MAPPA",
    trailerUrl: "https://www.youtube.com/embed/pkKu9hLT-t8",
    episodes: 47,
    status: "Ongoing",
    popularity: 94,
    characters: [
      { name: "Yuji Itadori", role: "Main", image: "https://cdn.myanimelist.net/images/characters/6/467646.jpg" },
      { name: "Megumi Fushiguro", role: "Main", image: "https://cdn.myanimelist.net/images/characters/2/426029.jpg" }
    ]
  },
  {
    id: "4",
    title: "One Piece",
    image: "https://cdn.myanimelist.net/images/anime/1244/138851.jpg",
    bannerImage: "https://cdn.myanimelist.net/images/anime/1244/138851l.jpg",
    synopsis: "Monkey D. Luffy sets off on an adventure with his pirate crew in hopes of finding the greatest treasure ever, known as the One Piece, and becoming the King of Pirates.",
    genres: ["Adventure", "Comedy", "Action"],
    imdbRating: 9.0,
    year: 1999,
    studio: "Toei Animation",
    trailerUrl: "https://www.youtube.com/embed/MCb13lbVGE0",
    episodes: 1100,
    status: "Ongoing",
    popularity: 97
  },
  {
    id: "5",
    title: "Death Note",
    image: "https://cdn.myanimelist.net/images/anime/9/9453.jpg",
    bannerImage: "https://cdn.myanimelist.net/images/anime/9/9453l.jpg",
    synopsis: "A high school student discovers a supernatural notebook that allows him to kill anyone by writing their name in it. He decides to rid the world of criminals, but a legendary detective is hot on his trail.",
    genres: ["Thriller", "Supernatural", "Psychological"],
    imdbRating: 9.0,
    year: 2006,
    studio: "Madhouse",
    trailerUrl: "https://www.youtube.com/embed/NlJZ-YgAt-c",
    episodes: 37,
    status: "Completed",
    popularity: 96
  },
  {
    id: "6",
    title: "My Hero Academia",
    image: "https://cdn.myanimelist.net/images/anime/10/78745.jpg",
    bannerImage: "https://cdn.myanimelist.net/images/anime/10/78745l.jpg",
    synopsis: "In a world where most people have superpowers called Quirks, a boy born without them dreams of becoming a superhero and is scouted by the world's greatest hero.",
    genres: ["Action", "Superhero", "School"],
    imdbRating: 8.4,
    year: 2016,
    studio: "Bones",
    trailerUrl: "https://www.youtube.com/embed/EPVkcxyOimI",
    episodes: 138,
    status: "Ongoing",
    popularity: 92
  },
  {
    id: "7",
    title: "Fullmetal Alchemist: Brotherhood",
    image: "https://cdn.myanimelist.net/images/anime/1208/94745.jpg",
    bannerImage: "https://cdn.myanimelist.net/images/anime/1208/94745l.jpg",
    synopsis: "Two brothers use alchemy to search for the Philosopher's Stone to restore their bodies after a failed attempt to bring their mother back to life.",
    genres: ["Action", "Adventure", "Fantasy"],
    imdbRating: 9.1,
    year: 2009,
    studio: "Bones",
    trailerUrl: "https://www.youtube.com/embed/--IcmZkvL0Q",
    episodes: 64,
    status: "Completed",
    popularity: 99
  },
  {
    id: "8",
    title: "Spy x Family",
    image: "https://cdn.myanimelist.net/images/anime/1441/122795.jpg",
    bannerImage: "https://cdn.myanimelist.net/images/anime/1441/122795l.jpg",
    synopsis: "A spy must build a fake family to execute a mission, not realizing that his fake wife is an assassin and his adopted daughter is a telepath.",
    genres: ["Comedy", "Action", "Slice of Life"],
    imdbRating: 8.5,
    year: 2022,
    studio: "Wit Studio / CloverWorks",
    trailerUrl: "https://www.youtube.com/embed/ofXigq9aIpo",
    episodes: 37,
    status: "Ongoing",
    popularity: 91
  },
  {
    id: "9",
    title: "Chainsaw Man",
    image: "https://cdn.myanimelist.net/images/anime/1806/126216.jpg",
    bannerImage: "https://cdn.myanimelist.net/images/anime/1806/126216l.jpg",
    synopsis: "Denji is a young man trapped in poverty, working off his deceased father's debt to the yakuza by working as a Devil Hunter. After merging with his pet devil Pochita, he becomes Chainsaw Man.",
    genres: ["Action", "Dark Fantasy", "Horror"],
    imdbRating: 8.5,
    year: 2022,
    studio: "MAPPA",
    trailerUrl: "https://www.youtube.com/embed/q15CRdE5Bv0",
    episodes: 12,
    status: "Ongoing",
    popularity: 90
  },
  {
    id: "10",
    title: "Naruto Shippuden",
    image: "https://cdn.myanimelist.net/images/anime/5/17407.jpg",
    bannerImage: "https://cdn.myanimelist.net/images/anime/5/17407l.jpg",
    synopsis: "Naruto Uzumaki, a young ninja with a demon fox sealed inside him, searches for recognition and dreams of becoming the Hokage, the leader of his village.",
    genres: ["Action", "Adventure", "Martial Arts"],
    imdbRating: 8.7,
    year: 2007,
    studio: "Pierrot",
    trailerUrl: "https://www.youtube.com/embed/1dy2zPPrKD0",
    episodes: 500,
    status: "Completed",
    popularity: 98
  },
  {
    id: "11",
    title: "Violet Evergarden",
    image: "https://cdn.myanimelist.net/images/anime/1795/95088.jpg",
    bannerImage: "https://cdn.myanimelist.net/images/anime/1795/95088l.jpg",
    synopsis: "A former soldier who served in the war takes a job as a ghostwriter to understand the meaning of the words 'I love you' spoken to her by someone dear.",
    genres: ["Drama", "Fantasy", "Slice of Life"],
    imdbRating: 8.4,
    year: 2018,
    studio: "Kyoto Animation",
    trailerUrl: "https://www.youtube.com/embed/0CJeDetA45Q",
    episodes: 13,
    status: "Completed",
    popularity: 88
  },
  {
    id: "12",
    title: "Tokyo Revengers",
    image: "https://cdn.myanimelist.net/images/anime/1839/122012.jpg",
    bannerImage: "https://cdn.myanimelist.net/images/anime/1839/122012l.jpg",
    synopsis: "A young man discovers he can travel back in time and decides to change the past to save his ex-girlfriend who was killed by a gang.",
    genres: ["Action", "Drama", "Supernatural"],
    imdbRating: 8.2,
    year: 2021,
    studio: "Liden Films",
    trailerUrl: "https://www.youtube.com/embed/u4nj-fgzVvw",
    episodes: 49,
    status: "Completed",
    popularity: 85
  }
];

export const reviewsData: Review[] = [
  {
    id: "r1",
    animeId: "1",
    author: "AnimeKing",
    rating: 10,
    text: "Attack on Titan is a masterpiece. The story, animation, and character development are unparalleled. Every episode keeps you on the edge of your seat!",
    date: "2024-01-15",
    avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=50&h=50&fit=crop"
  },
  {
    id: "r2",
    animeId: "1",
    author: "OtakuMaster",
    rating: 9,
    text: "Incredible anime with amazing plot twists. The final season was everything I hoped for and more.",
    date: "2024-01-10",
    avatar: "https://images.unsplash.com/photo-1599566150163-29194dcabd36?w=50&h=50&fit=crop"
  },
  {
    id: "r3",
    animeId: "2",
    author: "DemonFan",
    rating: 9,
    text: "The animation quality in Demon Slayer is absolutely breathtaking. Ufotable outdid themselves!",
    date: "2024-01-08",
    avatar: "https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=50&h=50&fit=crop"
  },
  {
    id: "r4",
    animeId: "3",
    author: "CursedEnergy",
    rating: 8,
    text: "Jujutsu Kaisen has some of the best fight scenes in modern anime. The characters are so likeable!",
    date: "2024-01-05",
    avatar: "https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=50&h=50&fit=crop"
  },
  {
    id: "r5",
    animeId: "7",
    author: "AlchemyFan",
    rating: 10,
    text: "FMA Brotherhood is the gold standard for anime. Perfect story, perfect ending, perfect everything.",
    date: "2024-01-03",
    avatar: "https://images.unsplash.com/photo-1607746882042-944635dfe10e?w=50&h=50&fit=crop"
  }
];

export const allGenres = [
  "Action", "Adventure", "Comedy", "Drama", "Fantasy", "Horror", 
  "Psychological", "Romance", "School", "Sci-Fi", "Slice of Life", 
  "Supernatural", "Thriller", "Dark Fantasy", "Historical", "Superhero", "Martial Arts"
];
