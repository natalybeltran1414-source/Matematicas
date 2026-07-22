import React from "react";

import {
ScrollView,
Text,
StyleSheet
} from "react-native";


import ExerciseCard from "../components/ExerciseCard";


export default function HomeScreen({navigation}){


const ejercicios=[


{
numero:"N1",
titulo:"Suma secuencial"
},


{
numero:"N2",
titulo:"Suma de múltiplos pares"
},


{
numero:"N3",
titulo:"Suma de múltiplos impares"
},


{
numero:"N4",
titulo:"Cantidad de números pares"
},


{
numero:"N5",
titulo:"Cantidad de números impares"
},


{
numero:"N6",
titulo:"Promedio de números"
},


{
numero:"N7",
titulo:"Potencia A elevado a B"
},


{
numero:"N8",
titulo:"Número máximo"
},


{
numero:"N9",
titulo:"Número mínimo"
},


{
numero:"N10",
titulo:"Máximo + mínimo"
},


{
numero:"N11",
titulo:"Ecuación Y=AX-BX+C"
},


{
numero:"N12",
titulo:"Ecuación Y=A(X-1)-BX+C"
},


{
numero:"N13",
titulo:"Tabla de multiplicar"
},


{
numero:"N14",
titulo:"Suma pares"
},


{
numero:"N15",
titulo:"Suma impares"
}


];


return(


<ScrollView style={styles.container}>


<Text style={styles.titulo}>
📚 Ejercicios Matemáticos
</Text>




{
ejercicios.map((item,index)=>(


<ExerciseCard

key={index}

numero={item.numero}

titulo={item.titulo}

onPress={()=>

navigation.navigate(
`Ejercicio${index+1}`
)

}

/>


))

}



</ScrollView>


);


}



const styles=StyleSheet.create({

container:{
backgroundColor:"#F8FAFC",
padding:20
},


titulo:{
fontSize:28,
fontWeight:"bold",
color:"#4F46E5",
marginTop:40
},


subtitulo:{
fontSize:16,
color:"#64748B",
marginVertical:15
}


});