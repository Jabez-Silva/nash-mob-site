import { Archivo } from "next/font/google";

/** Archivo variável: o eixo de largura (wdth) dá a voz condensada de placar. */
export const archivo = Archivo({
  subsets: ["latin", "latin-ext"],
  axes: ["wdth"],
  variable: "--font-archivo",
  display: "swap",
});
