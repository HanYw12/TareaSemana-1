//ejercicio 06

import React from "react";
import { View, Text } from "react-native";
import { headerStyles, viewStyles } from "../styles/AllStyles";

export const BusquedaProducto = () => {
  const catalogo: string[] = [
    "Audífonos",
    "Cargador",
    "Funda",
    "Teclado",
    "Mouse",
    "Monitor",
  ];

  const buscarProducto = (
    productos: string[],
    nombreBuscar: string,
  ): string => {
    const existe = productos.includes(nombreBuscar);

    if (existe) {
      return `El producto "${nombreBuscar}" sí existe en el catálogo.`;
    } else {
      return `El producto "${nombreBuscar}" no existe en el catálogo.`;
    }
  };

  const resultado1 = buscarProducto(catalogo, "Mouse");
  const resultado2 = buscarProducto(catalogo, "Impresora");

  console.log(resultado1);
  console.log(resultado2);

  return (
    <View style={viewStyles.view1}>
      <Text style={headerStyles.title}>Búsqueda de Productos</Text>
      <Text style={headerStyles.resultados}>{resultado1}</Text>
      <Text>{"\n"}</Text>
      <Text style={headerStyles.resultados}>{resultado2}</Text>
    </View>
  );
};
