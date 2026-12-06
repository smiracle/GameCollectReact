import React, {useState, useEffect} from 'react';
import {View, Text, Image, Button} from 'react-native';

import {IGame} from '../interfaces/IGame';
import {GlobalStyles} from './GlobalStyles';
import {GameImages} from './GameImages';
import {RouteProp} from '@react-navigation/native';
import {RootStackParamList} from './NavigationTypes';
import {allGameJsonData} from '../App';

type RandomProps = {
  route: RouteProp<RootStackParamList, 'Random'>;
};

const Random: React.FC<RandomProps> = ({route}) => {
  const [randomGame, setRandomGame] = useState<IGame | null>(null);
  const {selectedConsoles, filterByImage} = route.params;

  const selectRandomGame = () => {
    let filteredGames = allGameJsonData;

    if (selectedConsoles && selectedConsoles.length > 0) {
      filteredGames = filteredGames.filter(game =>
        selectedConsoles.includes(game.console),
      );
    }

    if (filterByImage) {
      filteredGames = filteredGames.filter(game =>
        GameImages.GetImage(game.game, game.console),
      );
    }

    if (filteredGames.length > 0) {
      const selectedGame =
        filteredGames[Math.floor(Math.random() * filteredGames.length)];
      setRandomGame(selectedGame);
    } else {
      setRandomGame(null);
    }
  };

  useEffect(() => {
    selectRandomGame();
  }, [selectedConsoles, filterByImage]);

  return (
    <>
      <View style={GlobalStyles.container}>
        {randomGame && (
          <View style={{marginTop: 20}}>
            <Text style={GlobalStyles.genericGameTitle}>
              {randomGame.game} ({randomGame.console})
            </Text>
            {GameImages.GetImage(randomGame.game, randomGame.console) && (
              <Image
                source={GameImages.GetImage(
                  randomGame.game,
                  randomGame.console,
                )}
                style={GlobalStyles.genericGameImage}
              />
            )}
            <View style={GlobalStyles.randomDataContainer}>
              <Text style={GlobalStyles.bigFont}>
                Loose Value: ${randomGame.loose_val}
              </Text>
              <Text style={GlobalStyles.bigFont}>
                Complete Value: ${randomGame.complete_val}
              </Text>
              <Text style={GlobalStyles.bigFont}>
                New Value: ${randomGame.new_val}
              </Text>
            </View>
          </View>
        )}
      </View>
      <Button title="Another!" onPress={selectRandomGame} />
    </>
  );
};

export default Random;
