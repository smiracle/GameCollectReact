// AppNavigator.tsx (or whatever the file name is)
import React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';

import App from './App';
import Search from './components/Search';
import Quiz from './components/Quiz';
import Random from './components/Random';
import QuizSettings from './components/QuizSettings';
import {RootStackParamList} from './components/NavigationTypes';
import RandomSettings from './components/RandomSettings';

const Stack = createNativeStackNavigator<RootStackParamList>();

const AppNavigator = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Home" component={App} />
        <Stack.Screen name="Search" component={Search} />
        <Stack.Screen name="QuizSettings" component={QuizSettings} />
        <Stack.Screen name="Quiz" component={Quiz} />
        <Stack.Screen name="Random" component={Random} />
        <Stack.Screen name="RandomSettings" component={RandomSettings} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;
