import {IGame} from '../interfaces/IGame';

export type RootStackParamList = {
  Home: undefined;
  Search: undefined;
  QuizSettings: undefined;
  Quiz: {filteredGames: IGame[]};
  RandomSettings: undefined;
  Random: {selectedConsoles: string[]; filterByImage: boolean};
};
