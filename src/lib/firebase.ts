// This is a mock implementation of Firebase services.
// In a real application, you would replace this with the actual Firebase SDK.
import type { Movie, User } from './types';
import { PlaceHolderImages } from './placeholder-images';

const getPosterUrl = (id: string) => {
  const img = PlaceHolderImages.find(p => p.id === `movie_poster_${id}`);
  return img ? img.imageUrl : 'https://picsum.photos/seed/placeholder/500/750';
}

const movies: Movie[] = [
  { id: '1', title: 'Inception', posterUrl: getPosterUrl('1'), synopsis: 'A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.', cast: ['Leonardo DiCaprio', 'Joseph Gordon-Levitt', 'Elliot Page'], year: 2010, rating: 8.8, genres: ['Sci-Fi', 'Action', 'Thriller'], streamUrl: 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4' },
  { id: '2', title: 'The Dark Knight', posterUrl: getPosterUrl('2'), synopsis: 'When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice.', cast: ['Christian Bale', 'Heath Ledger', 'Aaron Eckhart'], year: 2008, rating: 9.0, genres: ['Action', 'Crime', 'Drama'], streamUrl: 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4' },
  { id: '3', title: 'Interstellar', posterUrl: getPosterUrl('3'), synopsis: 'A team of explorers travel through a wormhole in space in an attempt to ensure humanity\'s survival.', cast: ['Matthew McConaughey', 'Anne Hathaway', 'Jessica Chastain'], year: 2014, rating: 8.6, genres: ['Sci-Fi', 'Drama', 'Adventure'], streamUrl: 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4' },
  { id: '4', title: 'Parasite', posterUrl: getPosterUrl('4'), synopsis: 'Greed and class discrimination threaten the newly formed symbiotic relationship between the wealthy Park family and the destitute Kim clan.', cast: ['Song Kang-ho', 'Lee Sun-kyun', 'Cho Yeo-jeong'], year: 2019, rating: 8.6, genres: ['Comedy', 'Drama', 'Thriller'], streamUrl: 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4' },
  { id: '5', title: 'The Matrix', posterUrl: getPosterUrl('5'), synopsis: 'A computer hacker learns from mysterious rebels about the true nature of his reality and his role in the war against its controllers.', cast: ['Keanu Reeves', 'Laurence Fishburne', 'Carrie-Anne Moss'], year: 1999, rating: 8.7, genres: ['Action', 'Sci-Fi'], streamUrl: 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4' },
  { id: '6', title: 'Pulp Fiction', posterUrl: getPosterUrl('6'), synopsis: 'The lives of two mob hitmen, a boxer, a gangster and his wife, and a pair of diner bandits intertwine in four tales of violence and redemption.', cast: ['John Travolta', 'Uma Thurman', 'Samuel L. Jackson'], year: 1994, rating: 8.9, genres: ['Crime', 'Drama'], streamUrl: 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4' },
  { id: '7', title: 'Forrest Gump', posterUrl: getPosterUrl('7'), synopsis: 'The presidencies of Kennedy and Johnson, the Vietnam War, the Watergate scandal and other historical events unfold from the perspective of an Alabama man with an IQ of 75, whose only desire is to be reunited with his childhood sweetheart.', cast: ['Tom Hanks', 'Robin Wright', 'Gary Sinise'], year: 1994, rating: 8.8, genres: ['Drama', 'Romance'], streamUrl: 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4' },
  { id: '8', title: 'The Lord of the Rings', posterUrl: getPosterUrl('8'), synopsis: 'A meek Hobbit from the Shire and eight companions set out on a journey to destroy the powerful One Ring and save Middle-earth from the Dark Lord Sauron.', cast: ['Elijah Wood', 'Ian McKellen', 'Orlando Bloom'], year: 2001, rating: 8.8, genres: ['Action', 'Adventure', 'Drama'], streamUrl: 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4' },
  { id: '9', title: 'Spirited Away', posterUrl: getPosterUrl('9'), synopsis: 'During her family\'s move to the suburbs, a sullen 10-year-old girl wanders into a world ruled by gods, witches, and spirits, and where humans are changed into beasts.', cast: ['Daveigh Chase', 'Suzanne Pleshette', 'Miyu Irino'], year: 2001, rating: 8.6, genres: ['Animation', 'Adventure', 'Family'], streamUrl: 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/SubaruOutbackOnStreetAndDirt.mp4' },
  { id: '10', title: 'Gladiator', posterUrl: getPosterUrl('10'), synopsis: 'A former Roman General sets out to exact vengeance against the corrupt emperor who murdered his family and sent him into slavery.', cast: ['Russell Crowe', 'Joaquin Phoenix', 'Connie Nielsen'], year: 2000, rating: 8.5, genres: ['Action', 'Adventure', 'Drama'], streamUrl: 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4' },
  { id: '11', title: 'The Shawshank Redemption', posterUrl: getPosterUrl('11'), synopsis: 'Two imprisoned men bond over a number of years, finding solace and eventual redemption through acts of common decency.', cast: ['Tim Robbins', 'Morgan Freeman', 'Bob Gunton'], year: 1994, rating: 9.3, genres: ['Drama'], streamUrl: 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/WeAreGoingOnBullrun.mp4' },
  { id: '12', title: 'The Godfather', posterUrl: getPosterUrl('12'), synopsis: 'The aging patriarch of an organized crime dynasty transfers control of his clandestine empire to his reluctant son.', cast: ['Marlon Brando', 'Al Pacino', 'James Caan'], year: 1972, rating: 9.2, genres: ['Crime', 'Drama'], streamUrl: 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/WhatCarCanYouGetForAGrand.mp4' },
];

let users: { [key: string]: User } = {
  'test-user-123': {
    uid: 'test-user-123',
    email: 'user@example.com',
    displayName: 'Cinephile',
    photoURL: 'https://i.pravatar.cc/150?u=user@example.com',
    watchlist: ['2', '5', '9'],
    viewingHistory: ['1', '3', '7']
  }
};

// Mock data fetching
export const getMovies = async (): Promise<Movie[]> => {
  return new Promise(resolve => setTimeout(() => resolve(movies), 500));
};

export const getMovieById = async (id: string): Promise<Movie | undefined> => {
  return new Promise(resolve => setTimeout(() => resolve(movies.find(m => m.id === id)), 300));
};

export const searchMovies = async (query: string): Promise<Movie[]> => {
  const lowerCaseQuery = query.toLowerCase();
  const results = movies.filter(m => m.title.toLowerCase().includes(lowerCaseQuery));
  return new Promise(resolve => setTimeout(() => resolve(results), 400));
};

export const getUserData = async (uid: string): Promise<User | null> => {
  return new Promise(resolve => setTimeout(() => resolve(users[uid] || null), 200));
}

export const updateUserWatchlist = async (uid: string, watchlist: string[]): Promise<void> => {
  if (users[uid]) {
    users[uid].watchlist = watchlist;
  }
  return new Promise(resolve => setTimeout(resolve, 100));
}

// Mock auth
export const mockSignIn = async (email: string): Promise<User> => {
  if (email === 'user@example.com') {
    const user = users['test-user-123'];
    return new Promise(resolve => setTimeout(() => resolve(user), 500));
  }
  return Promise.reject(new Error('User not found'));
}

export const mockSignUp = async (email: string, displayName: string): Promise<User> => {
  const newUser: User = {
    uid: `new-user-${Date.now()}`,
    email,
    displayName,
    photoURL: `https://i.pravatar.cc/150?u=${email}`,
    watchlist: [],
    viewingHistory: []
  };
  users[newUser.uid] = newUser;
  return new Promise(resolve => setTimeout(() => resolve(newUser), 500));
}
