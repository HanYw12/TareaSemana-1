//ejercicio 04
import React from "react";
import { View, Text } from "react-native";
import { headerStyles, viewStyles } from "../styles/AllStyles";

export const PromedioEstudiantes = () => {
  //un arreglo de arreglos
  const estudiantes = [
    { nombre: "Carlos", edad: 20, calificacion: 9 },
    { nombre: "María", edad: 19, calificacion: 7 },
    { nombre: "Luis", edad: 21, calificacion: 8 },
    { nombre: "Ana", edad: 18, calificacion: 10 },
    { nombre: "Pedro", edad: 22, calificacion: 6 },
  ];

  const calcularPromedio = (lista: typeof estudiantes): number => {
    let suma = 0;
    for (let i = 0; i < lista.length; i++) {
      suma += lista[i].calificacion;
    }
    return Number((suma / lista.length).toFixed(2));
  };

  const promedio = calcularPromedio(estudiantes);

  const mensaje =
    promedio >= 7 ? "El grupo aprobó" : "El grupo necesita refuerzo";

  console.log("Promedio:", promedio);
  console.log(mensaje);

  return (
    <View style={viewStyles.view1}>
      <Text style={headerStyles.title}>Promedio Grupal</Text>
      <Text>{"\n"}Promedio del grupo: {promedio}</Text>
      <Text>{mensaje}</Text>
    </View>
  );
};
