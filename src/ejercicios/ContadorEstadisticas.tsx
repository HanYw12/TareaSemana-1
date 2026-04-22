//ejercicio 9
import React from "react";
import { View, Text } from "react-native";
import { headerStyles, viewStyles } from "../styles/AllStyles";

export const ContadorEstadisticas = () => {
  const edades: number[] = [17, 23, 15, 30, 25, 19, 28, 16, 22, 35, 18, 29];

  const contarElementos = (arreglo: number[]): number => {
    return arreglo.length;
  };

  const contarMayoresDeEdad = (listaEdades: number[]): number => {
    return listaEdades.filter((edad) => edad >= 18).length;
  };

  const contarMenoresDeEdad = (listaEdades: number[]): number => {
    return listaEdades.filter((edad) => edad < 18).length;
  };

  const totalUsuarios = contarElementos(edades);
  const mayoresEdad = contarMayoresDeEdad(edades);
  const menoresEdad = contarMenoresDeEdad(edades);

  console.log(`Total de usuarios: ${totalUsuarios}`);
  console.log(`Mayores de edad: ${mayoresEdad}`);
  console.log(`Menores de edad: ${menoresEdad}`);

  return (
    <View style={viewStyles.view1}>
      <Text style={headerStyles.title}>Estadisticas</Text>
      <Text style={headerStyles.resultados}>Total de usuarios: {totalUsuarios}</Text>
      <Text style={headerStyles.resultados}>Mayores de edad: {mayoresEdad}</Text>
      <Text style={headerStyles.resultados}>Menores de edad: {menoresEdad}</Text>
    </View>
  );
};
