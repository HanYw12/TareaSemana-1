//ejercicio 01

import React from "react";
import { Text, View } from "react-native";
import { headerStyles, viewStyles } from "../styles/AllStyles";

export const CalculoDescuento = () => {
  const calcularDescuento = (
    precioOriginal: number,
    porcentajeDescuento: number,
  ): number => {
    const descuento = precioOriginal * (porcentajeDescuento / 100);
    const precioFinal = precioOriginal - descuento;
    return precioFinal;
  };
  const descuento1 = 10;
  const precio1 = 80;
  const precioFinal1 = calcularDescuento(precio1, descuento1);
  const porcentajeDescuento1 = descuento1 / 100;
  //console.log(
  //  `Precio original: $${precio1.toFixed(2)} — Precio final: $${precioFinal1.toFixed(2)}`
  //);

  return (
    <View style={viewStyles.view1}>
      <Text style={headerStyles.title}>Cálculo de Descuento</Text>
      <Text style={headerStyles.resultados}>
        Precio original: ${precio1.toFixed(2)} — Precio final: $
        {precioFinal1.toFixed(2)}
      </Text>

      <Text style={headerStyles.resultados}>
        Descuento Aplicado : %{descuento1}
      </Text>
    </View>
  );
};
