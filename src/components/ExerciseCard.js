import React from "react";

import {
View,
Text,
TouchableOpacity,
StyleSheet
} from "react-native";


export default function ExerciseCard({numero,titulo,onPress}){


return(

<TouchableOpacity
style={styles.card}
onPress={onPress}
>


<View style={styles.numeroBox}>

<Text style={styles.numero}>
{numero}
</Text>

</View>


<View>

<Text style={styles.titulo}>
{titulo}
</Text>

<Text style={styles.texto}>
Resolver ejercicio matemático
</Text>

</View>


</TouchableOpacity>

);

}



const styles=StyleSheet.create({

card:{

backgroundColor:"#FFFFFF",

padding:18,

borderRadius:18,

marginBottom:15,

flexDirection:"row",

alignItems:"center",

elevation:3

},


numeroBox:{

width:55,

height:55,

backgroundColor:"#4F46E5",

borderRadius:15,

justifyContent:"center",

alignItems:"center",

marginRight:15

},


numero:{

color:"#FFFFFF",

fontSize:20,

fontWeight:"bold"

},


titulo:{

fontSize:17,

fontWeight:"bold",

color:"#1E293B"

},


texto:{

color:"#64748B",

marginTop:5

}


});