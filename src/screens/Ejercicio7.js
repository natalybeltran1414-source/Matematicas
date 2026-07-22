import React, {useState} from 'react';
import {View, Text, TextInput, TouchableOpacity, StyleSheet} from 'react-native';

export default function Ejercicio7(){
  const [base,setBase]=useState("");
  const [exponente,setExponente]=useState("");
  const [resultado,setResultado]=useState("");

  function calcular(){
    let a=parseInt(base);
    let b=parseInt(exponente);

    if(a<=0||b<=0){
      setResultado("Ingrese números mayores que 0");
      return;
    }

    let potencia=Math.pow(a,b);
    setResultado(`${a}^${b} = ${potencia}`);
  }

  return(
    <View style={styles.container}>
      <Text style={styles.titulo}>Ejercicio N7</Text>
      <Text style={styles.descripcion}>Potencia A elevado a B</Text>
      <TextInput
        style={styles.input}
        placeholder="Base (A)"
        keyboardType="numeric"
        value={base}
        onChangeText={setBase}
      />
      <TextInput
        style={styles.input}
        placeholder="Exponente (B)"
        keyboardType="numeric"
        value={exponente}
        onChangeText={setExponente}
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
