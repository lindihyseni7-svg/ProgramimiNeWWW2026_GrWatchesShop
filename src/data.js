// Fotot i marrim nga folderi images
import rolexFoto from "../images/rolex-sea-dweller-card.webp";
import gucciFoto from "../images/gucci-blue-card.jpg";
import seikoFoto from "../images/wcard-seiko.webp";
import dieselFoto from "../images/diesel-blue-card.webp";
import audemarsFoto from "../images/o6.jpg";
import alpinaFoto from "../images/alpina-pink-card.webp";

// Lista e oreve te reja
export const oret = [
  {
    id: 1,
    marka: "Rolex",
    emri: "Sea-Dweller",
    kategoria: "Luksoze",
    cmimi: 13500,
    foto: rolexFoto,
    eRe: true,
  },
  {
    id: 2,
    marka: "Gucci",
    emri: "Blue Dial",
    kategoria: "Luksoze",
    cmimi: 1200,
    foto: gucciFoto,
    eRe: false,
  },
  {
    id: 3,
    marka: "Seiko",
    emri: "5 Sports Black",
    kategoria: "Sportive",
    cmimi: 520,
    foto: seikoFoto,
    eRe: true,
  },
  {
    id: 4,
    marka: "Diesel",
    emri: "Blue Chronograph",
    kategoria: "Sportive",
    cmimi: 230,
    foto: dieselFoto,
    eRe: false,
  },
  {
    id: 5,
    marka: "Audemars Piguet",
    emri: "Royal Oak Tourbillon",
    kategoria: "Luksoze",
    cmimi: 28000,
    foto: audemarsFoto,
    eRe: false,
  },
  {
    id: 6,
    marka: "Alpina",
    emri: "Pink Edition",
    kategoria: "Klasike",
    cmimi: 650,
    foto: alpinaFoto,
    eRe: true,
  },
];

// Kategorite per butonat e filtrit
export const kategorite = ["Te gjitha", "Luksoze", "Sportive", "Klasike"];

// Keshillat per seksionin "Kujdesi per oren"
export const keshillat = [
  {
    id: 1,
    titulli: "Pastroje rregullisht",
    teksti: "Fshije oren me nje cope te bute dhe te thate.",
  },
  {
    id: 2,
    titulli: "Kujdes nga uji",
    teksti: "Jo cdo ore eshte e pershtatshme per not ose dush.",
  },
  {
    id: 3,
    titulli: "Ndrro baterine me kohe",
    teksti: "Bateria e vjeter mund ta demtoje mekanizmin.",
  },
];
