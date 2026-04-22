//ejercicio 8
import React from 'react';
import { View, Text } from 'react-native';
import { headerStyles, viewStyles } from '../styles/AllStyles';

export const FuncionDescribir = () => {

  const describirProducto = (
    nombre: string,
    precio?: number,
    categoria?: string
  ): string => {

    let mensaje = `Producto: ${nombre}`;

    if (precio !== undefined) {
      mensaje += ` — Precio: $${precio.toFixed(2)}`;
    }

    if (categoria !== undefined) {
      mensaje += ` — Categoría: ${categoria}`;
    }

    return mensaje;
  };

  const resultado1 = describirProducto("Audífonos");
  const resultado2 = describirProducto("Audífonos", 45);
  const resultado3 = describirProducto(
    "Audífonos",
    45,
    "Electrónico"
  );

  return (
    <View style={viewStyles.view1}>
        <Text style={headerStyles.title}>Descripción</Text>
      <Text style={headerStyles.resultados}>{resultado1}</Text>
      <Text>{"\n"}</Text>

      <Text style={headerStyles.resultados}>{resultado2}</Text>
      <Text>{"\n"}</Text>

      <Text style={headerStyles.resultados}>{resultado3}</Text>
    </View>
  );
};