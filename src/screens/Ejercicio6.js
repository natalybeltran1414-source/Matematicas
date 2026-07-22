import React, {useState} from 'react';
import {View, Text, TextInput, TouchableOpacity, StyleSheet} from 'react-native';

export default function Ejercicio6(){
  const [numero,setNumero]=useState("");
  const [resultado,setResultado]=useState("");

  function calcular(){
    let n=parseInt(numero);
    if(n<=0){
      setResultado("Ingrese un número mayor que 0");
      return;
    }

    let suma=0;
    let pasos="";

    for(let i=1;i<=n;i++){
      suma+=i;
      pasos+=i;
      if(i<n) pasos+="+";
    }

    let promedio=suma/n;
    setResultado(`(${pasos})/${n} = ${promedio}`);
  }

  return(
    <View style={styles.container}>
      <Text style={styles.titulo}>Ejercicio N6</Text>
      <Text style={styles.descripcion}>Promedio de los números del 1 al N</Text>
      <TextInput
        style={styles.input}
        placeholder="Ingrese número"
        keyboardType="numeric"
        value={numero}
        onChangeText={setNumero}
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
  input:{backgroundColor:"white",borderWidth:1,borderColor:"#ddd",borderRadius:12,padding:15,fontSize:18},
  boton:{backgroundColor:"#4F46E5",padding:15,borderRadius:12,marginTop:20},
  textoBoton:{color:"white",textAlign:"center",fontSize:18,fontWeight:"bold"},
  resultado:{marginTop:30,fontSize:22,fontWeight:"bold",color:"#16A34A"}
});
