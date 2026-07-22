import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import HomeScreen from "./src/screens/HomeScreen";
import Ejercicio1 from "./src/screens/Ejercicio1";
import Ejercicio2 from "./src/screens/Ejercicio2";
import Ejercicio3 from "./src/screens/Ejercicio3";
import Ejercicio4 from "./src/screens/Ejercicio4";
import Ejercicio5 from "./src/screens/Ejercicio5";
import Ejercicio6 from "./src/screens/Ejercicio6";
import Ejercicio7 from "./src/screens/Ejercicio7";
import Ejercicio8 from "./src/screens/Ejercicio8";
import Ejercicio9 from "./src/screens/Ejercicio9";
import Ejercicio10 from "./src/screens/Ejercicio10";
import Ejercicio11 from "./src/screens/Ejercicio11";
import Ejercicio12 from "./src/screens/Ejercicio12";
import Ejercicio13 from "./src/screens/Ejercicio13";
import Ejercicio14 from "./src/screens/Ejercicio14";
import Ejercicio15 from "./src/screens/Ejercicio15";

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Inicio" component={HomeScreen} />
        <Stack.Screen name="Ejercicio1" component={Ejercicio1} />
        <Stack.Screen name="Ejercicio2" component={Ejercicio2} />
        <Stack.Screen name="Ejercicio3" component={Ejercicio3} />
        <Stack.Screen name="Ejercicio4" component={Ejercicio4} />
        <Stack.Screen name="Ejercicio5" component={Ejercicio5} />
        <Stack.Screen name="Ejercicio6" component={Ejercicio6} />
        <Stack.Screen name="Ejercicio7" component={Ejercicio7} />
        <Stack.Screen name="Ejercicio8" component={Ejercicio8} />
        <Stack.Screen name="Ejercicio9" component={Ejercicio9} />
        <Stack.Screen name="Ejercicio10" component={Ejercicio10} />
        <Stack.Screen name="Ejercicio11" component={Ejercicio11} />
        <Stack.Screen name="Ejercicio12" component={Ejercicio12} />
        <Stack.Screen name="Ejercicio13" component={Ejercicio13} />
        <Stack.Screen name="Ejercicio14" component={Ejercicio14} />
        <Stack.Screen name="Ejercicio15" component={Ejercicio15} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
