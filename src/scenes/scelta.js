
import { LARGHEZZA, ALTEZZA } from "../costanti.js";
import { SCELTE, scelta_corrente, scelte_fatte } from "./sapienza.js";
const PERCORSO_BOX = "assets/images/box_scelta.png";
const COLORE_TESTO = "0xFFFFFF";
const COLORE_ICONA = "0x800080";
const L_BOX = 490;
const A_BOX = 123;
const SCALA_BOX = 2;
const DIMENSIONE_TESTO = 22;
const MARGINE_BOX = 40;
const LATO_ICONA = 140;
const SPAZIO_ICONA = 20;
const PADDING_TESTO = 70;
const OFFSET_Y_CONTENUTO = 20;
const TASTO_SCELTA_A = PP.key_codes.A;
const TASTO_SCELTA_B = PP.key_codes.B;
const TESTO_COMANDI = "(premi A oppure B)";

let immagine_box;

function preload_scelta(s) {
    immagine_box = PP.assets.image.load(s, PERCORSO_BOX);
}

function create_scelta(s) {
    let dati = SCELTE[scelta_corrente];
    let testo = dati.testo + "\n\nA) " + dati.a.nome
    + "        B) " + dati.b.nome + "\n\n" + TESTO_COMANDI;

    let l_box = L_BOX * SCALA_BOX;
    let a_box = A_BOX * SCALA_BOX;
    let l_gruppo = LATO_ICONA + SPAZIO_ICONA + l_box;
    let x_inizio = (LARGHEZZA - l_gruppo) / 2;
    let x_icona = x_inizio + LATO_ICONA / 2;
    let x_box = x_inizio + LATO_ICONA + SPAZIO_ICONA + l_box / 2;
    let y_box = ALTEZZA - MARGINE_BOX - a_box / 2;
    let y_contenuto = y_box + OFFSET_Y_CONTENUTO;
    let x_testo = x_box - l_box / 2 + PADDING_TESTO;

    let box = PP.assets.image.add(s, immagine_box, x_box, y_box, 0.5, 0.5);
    box.geometry.scale_x = SCALA_BOX;
    box.geometry.scale_y = SCALA_BOX;
    PP.shapes.rectangle_add(s,
        x_icona, y_contenuto,
        LATO_ICONA, LATO_ICONA, COLORE_ICONA, 1);
    PP.shapes.text_styled_add(s,
        x_testo, y_contenuto, testo,
        DIMENSIONE_TESTO, "Arial", "normal", COLORE_TESTO, null, 0, 0.5);
}

function update_scelta(s) {
    if (PP.interactive.kb.is_key_just_down(s, TASTO_SCELTA_A)) {
        scelte_fatte[scelta_corrente] = "a";
        PP.scenes.stop_overlay();
    } else if (PP.interactive.kb.is_key_just_down(s, TASTO_SCELTA_B)) {
        scelte_fatte[scelta_corrente] = "b";
        PP.scenes.stop_overlay();
    }
}


function destroy_scelta(s) {}

PP.scenes.add("scelta", preload_scelta, create_scelta, update_scelta, destroy_scelta);