//ejercicio 02

import React from 'react';
import { Text, View } from 'react-native';
import { headerStyles, viewStyles } from '../styles/AllStyles';

export const SumayPromedio = () => {

    //Arreglo predefinido
  const notas: number[] = [8, 7, 9, 6, 10, 8, 7, 9, 5, 8];


  const sumarNotas = (notas: number[]): number => {
    let suma : number = 0;

    for (let i = 0; i < notas.length; i++) {
      suma += notas[i];
    }

    return suma;
  };

  const promedioNotas = (notas: number[]): number => {
    const sumaTotal = sumarNotas(notas);
    const promedio = sumaTotal / notas.length;
    return Number(promedio.toFixed(2));
  };

  const total = sumarNotas(notas);
  const promedio = promedioNotas(notas);


  return (
    <View style={viewStyles.view1} >
      <Text style={headerStyles.title}>Suma y Promedio de Notas</Text>
      <Text>Suma total: {total}</Text>
     <Text>Promedio: {promedio}</Text>
    </View>
  );
};