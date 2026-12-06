import React from 'react';
import {View, Text, Button} from 'react-native';
import gameData from './data/game_prices.json';
import {createStackNavigator} from '@react-navigation/stack';
import {NavigationProp, useNavigation} from '@react-navigation/native';
import {GlobalStyles} from './components/GlobalStyles';
import {IGame} from './interfaces/IGame';

type RootStackParamList = {
  Home: undefined;
  Search: undefined;
  Quiz: undefined;
  QuizSettings: undefined;
  Random: undefined;
  RandomSettings: undefined;
  // Add other screens here
};

export const allGameJsonData: IGame[] = gameData as IGame[];

export const consoles = [
  'super-nintendo',
  'nes',
  'nintendo-64',
  'gamecube',
  'wii',
  'wii-u',
  'nintendo-switch',
  'gameboy',
  'gameboy-advance',
  'nintendo-ds',
  'virtual-boy',
  'playstation',
  'playstation-2',
  'playstation-3',
  'playstation-4',
  'sega-genesis',
  'sega-32x',
  'sega-saturn',
  'sega-dreamcast',
  'sega-game-gear',
  'xbox',
  'xbox-360',
  'xbox-one',
];

type AppNavigationProp = NavigationProp<RootStackParamList, 'Home'>;
const Stack = createStackNavigator<RootStackParamList>();
const App = () => {
  const navigation = useNavigation<AppNavigationProp>();
  const rawDate = allGameJsonData[0]?.date;
  const [day, month, year] = rawDate.split('/').map(Number);

  const formattedDate = new Date(year, month - 1, day);

  const formatDate = (date: Date) => {
    const options: Intl.DateTimeFormatOptions = {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    };
    return date.toLocaleDateString('en-US', options);
  };

  const displayDate = formatDate(formattedDate);

  return (
    <View style={GlobalStyles.container}>
      <Text style={GlobalStyles.header}>Video Game Price Lookup</Text>
      <Text style={GlobalStyles.date}>Last updated: {displayDate}</Text>
      <Text style={GlobalStyles.date}>
        Disclaimer: This app is for personal use only.
      </Text>
      <View style={GlobalStyles.buttonContainer}>
        <Button
          title="Search"
          onPress={() => {
            navigation.navigate('Search');
          }}
        />
        <Button
          title="Quiz"
          onPress={() => navigation.navigate('QuizSettings')}
        />
        <Button
          title="Random"
          onPress={() => navigation.navigate('RandomSettings')}
        />
      </View>
    </View>
  );
};

export default App;
