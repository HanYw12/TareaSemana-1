//ejercicio 07
import React from 'react';
import { View, Text } from 'react-native';
import { headerStyles, viewStyles } from '../styles/AllStyles';

export const TipadoConInterfaces = () => {

  interface Dispositivo {
    nombre: string;
    marca: string;
    precio: number;
    disponible: boolean;
  }

  const dispositivos: Dispositivo[] = [
    {
      nombre: "Laptop",
      marca: "Dell",
      precio: 850,
      disponible: true
    },
    {
      nombre: "Tablet",
      marca: "Samsung",
      precio: 320,
      disponible: false
    },
    {
      nombre: "Mouse",
      marca: "Logitech",
      precio: 25,
      disponible: true
    },
    {
      nombre: "Monitor",
      marca: "LG",
      precio: 210,
      disponible: true
    }
  ];

  const disponibles = dispositivos.filter(
    (item) => item.disponible === true
  );

  disponibles.forEach((item) => {
    console.log(
      `Nombre: ${item.nombre} - Precio: $${item.precio}`
    );
  });

  return (
    <View style={viewStyles.view1}>
      <Text style={headerStyles.title}>Dispositivos disponibles:</Text>

      {disponibles.map((item, index) => (
        <Text  key={index} style={headerStyles.resultados}>
          {item.nombre} - ${item.precio}
        </Text>
      ))}
    </View>
  );
};