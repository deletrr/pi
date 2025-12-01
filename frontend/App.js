import * as React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import LessonList from "./src/screens/LessonList"; 

import Carousel from "./src/screens/carousel";
import Team from "./src/screens/team";
import Home from "./src/screens/home";
import Class from "./src/screens/class"
import Ranking from "./src/screens/ranking"
import Login from "./src/screens/login"
import Register from "./src/screens/register"
import Authenticate from "./src/screens/authenticate"
import BasicMath from "./src/screens/basicMath"
//import Addition from "./src/screens/addition"
import Schoolbook from "./src/screens/schoolbook"
import Test from "./src/screens/test"
import Exercise from "./src/screens/exercise"
import Profile from "./src/screens/profile"

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Login"
        screenOptions={{
          headerShown: false,
        }}
      >
        <Stack.Screen name="Login" component={Login} />
        <Stack.Screen name="Register" component={Register} />
        <Stack.Screen name="Authenticate" component={Authenticate} />
        <Stack.Screen name="Carousel" component={Carousel} />
        <Stack.Screen name="Team" component={Team} />
        <Stack.Screen name="home" component={Home} />
        <Stack.Screen name="class" component={Class} />
        <Stack.Screen name="BasicMath" component={BasicMath} />
        <Stack.Screen name="LessonList" component={LessonList} />
        <Stack.Screen name="Test" component={Test} />
        <Stack.Screen name="Schoolbook" component={Schoolbook} />
        <Stack.Screen name="ranking" component={Ranking} />
        <Stack.Screen name="Exercise" component={Exercise} />
        <Stack.Screen name="Profile" component={Profile} />

      </Stack.Navigator>
    </NavigationContainer>
  );
}
