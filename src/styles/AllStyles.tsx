import React from 'react';
import { StyleSheet } from "react-native";

export const AllStyles = () => {
  return (
    <div>AllStyles</div>
  )
}

export const COLORS = {
  primario: "#6C63FF",
  backgroundText: "#A6A1A1",
  background: "#7BB3AE",
  blanco: "#FFFFFF",
  textoOscuro: "#1A1A2E",
  textoGris: "#888888",
  borde: "#AD8C8C",
  inputFondo: "#FAFAFA",
  textoTitulo: "#011311",
  textoSubTitulo: "#464CDB",
  textoResultados: "#042622",
};

export const viewStyles = StyleSheet.create({
    view1:{
        alignContent:"center",
        paddingTop:30,
        paddingHorizontal:20,
    }

});


export const headerStyles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.background,
    alignItems:"center",
    textAlignVertical:'center',
    paddingTop: 100,
    paddingBottom: 20
  },
  title:{
    fontSize: 28,
    fontWeight:"500",
    color: COLORS.textoTitulo,
    marginBottom:4,
    alignItems:"center",
  },
  subtitle:{
    fontSize: 26,
    fontWeight:"400",
    color: COLORS.textoSubTitulo,
    marginBottom:4
  },
  resultados:{
    fontSize: 26,
    fontWeight:"300",
    color: COLORS.textoResultados,
    marginBottom:4
  },

});