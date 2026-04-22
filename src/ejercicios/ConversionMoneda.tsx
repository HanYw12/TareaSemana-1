//ejercicio 03
import React from 'react';
import { View, Text } from 'react-native';
import { headerStyles, viewStyles } from '../styles/AllStyles';

export const ConversionMoneda = () => {

    const precios: number[] = [10, 25, 40, 15, 60, 30, 5, 80, 20, 50];

    const convertidos = precios.map((precio) => (precio * 0.93).toFixed(2));

    console.log(precios); 
    console.log(convertidos);  





  return (
    <View style={viewStyles.view1}>
      <Text style={headerStyles.title}>Tasa de cambio de 0,93:</Text>
      <Text style={headerStyles.title}>Precios originales:</Text>
      <Text>{precios.join(" - ")}</Text>

      <Text>{"\n"}Precios convertidos:</Text>
      <Text>{"\n"}{convertidos.join(" - ")}</Text>
    </View>
  );

  




};