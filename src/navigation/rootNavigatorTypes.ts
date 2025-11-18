import type { Movie } from '../models/Movie.ts';
import { NativeStackScreenProps } from '@react-navigation/native-stack';

export type ROOT_STACK = {
  HOME: undefined;
  MOVIE_DETAIL: {
    id: number;
    movie?: Movie;
  };
  WATCHLIST: undefined;
};

export type HomeScreenProps = NativeStackScreenProps<ROOT_STACK, 'HOME'>;

export type MovieDetailScreenProps = NativeStackScreenProps<
  ROOT_STACK,
  'MOVIE_DETAIL'
>;

export type WaitlistScreenProps = NativeStackScreenProps<
  ROOT_STACK,
  'WATCHLIST'
>;
