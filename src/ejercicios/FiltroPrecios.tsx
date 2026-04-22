//Ejericio 05
import React from 'react';
import { View, Text } from 'react-native';
import { headerStyles, viewStyles } from '../styles/AllStyles';

export const FiltroPrecios = () => {



  const precios: number[] = [5, 120, 35, 200, 18, 75, 9, 140, 55, 300];


  const filtrarPrecios = (
    listaPrecios: number[],
    precioMaximo: number
  ): number[] => {
    return listaPrecios.filter((precio) => precio < precioMaximo);
  };

  const filtrar2 = precios.filter((valor) => valor > 200);
  

  const productosDentroRango = filtrarPrecios(precios, 100);

  return (
    <View style={viewStyles.view1}>
        <Text style={headerStyles.title}>Filtro de Valores</Text>
      <Text style={headerStyles.resultados}>
        Cantidad dentro del rango: {productosDentroRango.length}
      </Text>

      <Text style={headerStyles.resultados}>
        Valores: {productosDentroRango.join(" - ")}
      </Text>
    </View>
  );
};