import React, {useState} from 'react';
import {View, Text, TextInput, TouchableOpacity, StyleSheet} from 'react-native';

export default function Ejercicio12(){
  const [coefA,setCoefA]=useState("");
  const [coefB,setCoefB]=useState("");
  const [coefC,setCoefC]=useState("");
  const [resultado,setResultado]=useState("");

  function calcular(){
    let a=parseInt(coefA);
    let b=parseInt(coefB);
    let c=parseInt(coefC);

    if(a<=0||b<=0||c<=0){
      setResultado("Ingrese coeficientes positivos mayores que 0");
      return;
    }

    let pasos="";

    for(let x=1;x<=10;x++){
      let y=a*(x-1)-b*x+c;
      pasos+=`X=${x} → Y=${a}*(${x}-1)-${b}*${x}+${c}=${y}\n`;
    }

    setResultado(pasos);
  }

  return(
    <View style={styles.container}>
      <Text style={styles.titulo}>Ejercicio N12</Text>
      <Text style={styles.descripcion}>Y = A(X-1) - BX + C (X: 1 al 10)</Text>
      <TextInput
        style={styles.input}
        placeholder="Coeficiente A"
        keyboardType="numeric"
        value={coefA}
        onChangeText={setCoefA}
      />
      <TextInput
        style={styles.input}
        placeholder="Coeficiente B"
        keyboardType="numeric"
        value={coefB}
        onChangeText={setCoefB}
      />
      <TextInput
        style={styles.input}
        placeholder="Coeficiente C"
        keyboardType="numeric"
        value={coefC}
        onChangeText={setCoefC}
      />
      <TouchableOpacity style={styles.boton} onPress={calcular}>
        <Text style={styles.textoBoton}>Resolver</Text>
      </TouchableOpacity>
      <Text style={styles.resultado}>{resultado}</Text>
    </View>
  );
}

const styles=StyleSheet.create({
  container:{flex:1,backgroundColor:"#F8FAFC",padding:25},
  titulo:{fontSize:28,fontWeight:"bold",color:"#4F46E5",marginBottom:15},
  descripcion:{fontSize:16,marginBottom:20},
  input:{backgroundColor:"white",borderWidth:1,borderColor:"#ddd",borderRadius:12,padding:15,fontSize:18,marginBottom:10},
  boton:{backgroundColor:"#4F46E5",padding:15,borderRadius:12,marginTop:10},
  textoBoton:{color:"white",textAlign:"center",fontSize:18,fontWeight:"bold"},
  resultado:{marginTop:30,fontSize:18,fontWeight:"bold",color:"#16A34A"}
});
