

import React from 'react';

import {
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  useColorScheme,
  View,
  Image
} from 'react-native';

import {
  Colors,
  DebugInstructions,
  Header,
  LearnMoreLinks,
  ReloadInstructions,
} from 'react-native/Libraries/NewAppScreen';

import { useNavigation } from '@react-navigation/native';

const FirstScreen = () => {
  const navigation = useNavigation();

  return (
    <View style={styles.mainContainer}>
      <View >
      <Image source={require('../assests/kpl.png')} style={{  alignSelf: 'center', marginTop: '15%', marginBottom: '10%' }} />
      <Text style={{color: 'white', fontWeight: '500', fontSize: 30, alignSelf: 'center', marginBottom: '20%',}}>Abbottabad Police</Text>
      </View>

      <View style={styles.btnContainer}>
        <TouchableOpacity onPress={() => navigation.navigate('SignIn')} style={styles.loginBtn}>
          <Text style={{color: '#000', fontWeight: '800', }}>LOG IN</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => navigation.navigate('Register')} style={styles.signupBtn}>
        <Text style={{color: 'white', fontWeight: '500'}}>REGISTER</Text>
        </TouchableOpacity>
      </View>


    </View>
  );
};

const styles = StyleSheet.create({
  mainContainer: {
    backgroundColor: 'black',
    flex: 1,
    justifyContent: 'flex-end',
  },
  loginBtn: {
    width: '45%',
    height: 60,
    backgroundColor: 'white',
    padding: 6,
    borderRadius: 6,
    borderColor: 'black',
    elevation: 3,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center' 
  },
  signupBtn: {
    width: '45%',
    height: 60,
    backgroundColor: '#000',
    borderRadius: 6,
    marginLeft: 10,
    padding: 6,
    elevation: 3,
    alignItems: 'center',
    justifyContent: 'center' 
  },
  btnContainer: {
    backgroundColor: 'white',
    flexDirection: 'row',
    height: 120,
    alignItems: 'center',
    justifyContent: 'center'
  },
});

export default FirstScreen;
