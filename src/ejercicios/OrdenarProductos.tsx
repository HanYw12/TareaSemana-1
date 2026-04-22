//Ejercicio 10
import React from 'react';
import { View, Text } from 'react-native';
import { headerStyles, viewStyles } from '../styles/AllStyles';

export const OrdenarProductos = () => {

  interface Producto {
    nombre: string;
    precio: number;
  }

  const productos: Producto[] = [
    { nombre: "Audífonos", precio: 45 },
    { nombre: "Laptop", precio: 1200 },
    { nombre: "Mouse", precio: 25 },
    { nombre: "Monitor", precio: 350 },
    { nombre: "Teclado", precio: 60 },
    { nombre: "Cargador", precio: 15 }
  ];

  const ordenarAscendente = (
    listaProductos: Producto[]
  ): Producto[] => {

    return [...listaProductos].sort(
      (a, b) => a.precio - b.precio
    );
  };

  const ordenarDescendente = (
    listaProductos: Producto[]
  ): Producto[] => {

    return [...listaProductos].sort(
      (a, b) => b.precio - a.precio
    );
  };

  const productosAsc = ordenarAscendente(productos);
  const productosDesc = ordenarDescendente(productos);

  console.log("Orden Ascendente:");
  productosAsc.forEach((item) => {
    console.log(`${item.nombre} - $${item.precio}`);
  });

  console.log("Orden Descendente:");
  productosDesc.forEach((item) => {
    console.log(`${item.nombre} - $${item.precio}`);
  });

  return (
    <View style={viewStyles.view1}>
      <Text style={headerStyles.subtitle}>Orden Ascendente:</Text>
      {productosAsc.map((item, index) => (
        <Text key={index} style={headerStyles.resultados}>
          {item.nombre} - ${item.precio}
        </Text>
      ))}

      <Text style={headerStyles.subtitle}>{"\n"}Orden Descendente:</Text>
      {productosDesc.map((item, index) => (
        <Text key={index} style={headerStyles.resultados}>
          {item.nombre} - ${item.precio}
        </Text>
      ))}
    </View>
  );
};