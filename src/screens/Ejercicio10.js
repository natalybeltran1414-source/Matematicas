import React, {useState} from 'react';
import {View, Text, TextInput, TouchableOpacity, StyleSheet} from 'react-native';

export default function Ejercicio10(){
  const [numA,setNumA]=useState("");
  const [numB,setNumB]=useState("");
  const [numC,setNumC]=useState("");
  const [resultado,setResultado]=useState("");

  function calcular(){
    let a=parseFloat(numA);
    let b=parseFloat(numB);
    let c=parseFloat(numC);

    if(isNaN(a)||isNaN(b)||isNaN(c)){
      setResultado("Ingrese los 3 números");
      return;
    }

    let max=Math.max(a,b,c);
    let min=Math.min(a,b,c);
    let suma=max+min;

    setResultado(`Max=${max} Min=${min} Suma=${suma}`);
  }

  return(
    <View style={styles.container}>
      <Text style={styles.titulo}>Ejercicio N10</Text>
      <Text style={styles.descripcion}>Suma del máximo con el mínimo</Text>
      <TextInput
        style={styles.input}
        placeholder="Número A"
        keyboardType="numeric"
        value={numA}
        onChangeText={setNumA}
      />
      <TextInput
        style={styles.input}
        placeholder="Número B"
        keyboardType="numeric"
        value={numB}
        onChangeText={setNumB}
      />
      <TextInput
        style={styles.input}
        placeholder="Número C"
        keyboardType="numeric"
        value={numC}
        onChangeText={setNumC}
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
  resultado:{marginTop:30,fontSize:22,fontWeight:"bold",color:"#16A34A"}
});
