
import React from 'react';

import {
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  useColorScheme,
  View,
} from 'react-native';

import {
  Colors,
  DebugInstructions,
  Header,
  LearnMoreLinks,
  ReloadInstructions,
} from 'react-native/Libraries/NewAppScreen';

import SignIn from './screens/SignIn';
import Register from './screens/Register';
import FirstScreen from './screens/FirstScreen';
import MainScreen from './screens/MainScreen';
import ReportCrime from './screens/ReportCrime';
import ReportDetail from './screens/ReportDetail';
import YourReprts from './screens/YourReprts';
import Feedback from './screens/Feedback';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';


const App = () => {

  const Stack = createNativeStackNavigator();
  return (
    // <View>
    //   {/* <Login /> */}
    //   <Text>Login</Text>
    // </View>
    <NavigationContainer>
      <Stack.Navigator >
        <Stack.Screen name="FirstScreen" component={FirstScreen} options={{headerShown: false, }}/>
        <Stack.Screen name="SignIn" component={SignIn} options={{headerTitle: '', headerStyle: {backgroundColor: 'white'}}}/>
        <Stack.Screen name="Register" component={Register} options={{headerTitle: '', headerStyle: {backgroundColor: 'white'}}}/>
        <Stack.Screen name="MainScreen" component={MainScreen} options={{headerTitle: '', headerTintColor: 'white', headerStyle: {backgroundColor: '#011422', },}}/>
        <Stack.Screen name="ReportCrime" component={ReportCrime} />
        <Stack.Screen name="ReportDetail" component={ReportDetail} options={{headerTitle: '', headerTintColor: 'white', headerStyle: {backgroundColor: '#011422', },}}/>
        <Stack.Screen name="YourReprts" component={YourReprts} options={{headerTitle: '', headerTintColor: 'white', headerStyle: {backgroundColor: '#012F46', },}}/>
        <Stack.Screen name="Feedback" component={Feedback} options={{headerTitle: '', headerTintColor: 'white', headerStyle: {backgroundColor: '#011422', },}}/>
      </Stack.Navigator>
    </NavigationContainer>

  );
};

const styles = StyleSheet.create({
  sectionContainer: {
    marginTop: 32,
    paddingHorizontal: 24,
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: '600',
  },
  sectionDescription: {
    marginTop: 8,
    fontSize: 18,
    fontWeight: '400',
  },
  highlight: {
    fontWeight: '700',
  },
});

export default App;
