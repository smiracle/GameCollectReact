import React, {useState, useEffect} from 'react';
import {View, Text, Button, Image, TouchableOpacity} from 'react-native';
import {IGame} from '../interfaces/IGame';
import {GlobalStyles} from './GlobalStyles';
import {RouteProp} from '@react-navigation/native';
import {RootStackParamList} from './NavigationTypes';
import {GameImages} from './GameImages';

type QuizProps = {
  route: RouteProp<RootStackParamList, 'Quiz'>;
};

const Quiz: React.FC<QuizProps> = ({route}) => {
  const numOptions = 8;
  const {filteredGames} = route.params;
  const [currentGame, setCurrentGame] = useState<IGame | null>(null);
  const [guessOptions, setGuessOptions] = useState<string[]>([]);
  const [previousGuess, setPreviousGuess] = useState('');
  const [result, setResult] = useState('');
  const [showResult, setShowResult] = useState(false);
  const [percentageDifference, setPercentageDifference] = useState(0);

  const setNewGame = () => {
    if (filteredGames.length === 0) {
      console.warn(
        'No games available to display for the selected filters. Check JSON data if this is unexpected.',
      );
      return;
    }

    let newGame,
      actualValue,
      attempts = 0;
    do {
      newGame = filteredGames[Math.floor(Math.random() * filteredGames.length)];
      actualValue =
        newGame?.loose_val && newGame.loose_val !== 'N/A'
          ? parseFloat(newGame.loose_val)
          : NaN;
      attempts++;
      if (attempts > filteredGames.length) {
        console.warn('No valid games found.');
        return;
      }
    } while (isNaN(actualValue));

    setCurrentGame(newGame);
    generateGuessOptions(newGame);
    setResult('');
    setShowResult(false);
  };

  useEffect(() => {
    setNewGame();
  }, []);

  const generateGuessOptions = (game: IGame) => {
    let actualValue = parseFloat(game.loose_val);
    let options = new Array(numOptions).fill(null).map(() => {
      // Randomly generate a value between 1% (0.01) to 200% (2) of the actual value
      const randomMultiplier = 0.01 + Math.random() * 1.99;
      return (actualValue * randomMultiplier).toFixed(2);
    });
    options.push(game.loose_val);

    options.sort((a, b) => parseFloat(a) - parseFloat(b));
    setGuessOptions(options);
  };

  const handleGuess = (guess: string) => {
    if (!currentGame) return;

    const actualValue = parseFloat(currentGame.loose_val);
    const userGuess = parseFloat(guess);
    const difference = Math.abs(userGuess - actualValue);
    const calculatedPercentageDifference = (
      (difference / actualValue) *
      100
    ).toFixed(2);

    setPercentageDifference(parseFloat(calculatedPercentageDifference));
    setPreviousGuess(`Guess: $${userGuess.toFixed(2).toString()}`);
    setResult(`Actual: $${actualValue.toFixed(2)}`);
    setShowResult(true);
  };

  const handleNext = () => {
    setPreviousGuess('');
    setNewGame();
  };

  const getAccuracyColor = (percentage: number) => {
    if (percentage < 25) return 'green';
    if (percentage < 50) return 'orange';
    return 'red';
  };

  return (
    <>
      <View style={GlobalStyles.quizContainer}>
        {currentGame && (
          <View style={GlobalStyles.quizGameContainer}>
            <Text style={GlobalStyles.genericGameTitle}>
              {currentGame.game} ({currentGame.console})
            </Text>
            {GameImages.GetImage(currentGame.game, currentGame.console) && (
              <Image
                source={GameImages.GetImage(
                  currentGame.game,
                  currentGame.console,
                )}
                style={GlobalStyles.genericGameImage}
              />
            )}
          </View>
        )}

        <View style={GlobalStyles.quizGuessOptionsContainer}>
          {guessOptions.map((guess, index) => (
            <View key={index} style={GlobalStyles.quizGuessButtonContainer}>
              <TouchableOpacity
                onPress={() => handleGuess(guess)}
                disabled={showResult}
                style={[
                  GlobalStyles.quizGuessButton,
                  previousGuess === guess && GlobalStyles.selectedGuessButton,
                ]}>
                <Text style={GlobalStyles.guessButtonText}>{`$${guess}`}</Text>
              </TouchableOpacity>
            </View>
          ))}

          <View style={GlobalStyles.quizAccuracyContainer}>
            {showResult && (
              <>
                <Text
                  style={[
                    GlobalStyles.quizAccuracyPercentage,
                    {color: getAccuracyColor(percentageDifference)},
                  ]}>
                  {(100 - percentageDifference).toFixed(0)}%
                </Text>
                <Text style={GlobalStyles.quizResultText}>{previousGuess}</Text>
                <Text style={GlobalStyles.quizResultText}>{result}</Text>
              </>
            )}
          </View>
        </View>
        <View style={GlobalStyles.nextButton}></View>
      </View>
      <Button title="Next" onPress={handleNext} />
    </>
  );
};

export default Quiz;
