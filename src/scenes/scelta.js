import { LARGHEZZA, ALTEZZA } from "../costanti.js";
import { SCELTE, scelta_corrente, scelte_fatte } from "./sapienza.js";
const PERCORSO_BOX = "assets/images/box_scelta1.png";
const PERCORSO_ICONA = "assets/images/icon.png";
const COLORE_TESTO = "0x3B2A1A";
const DIMENSIONE_TESTO = 22;
const A_BOX = 186;
const X_ICONA = 0;
const MARGINE_BASSO_ICONA = 0;
const MARGINE_BASSO_BOX = 22;
const SOVRAPPOSIZIONE_ICONA_BOX = 0;
const TASTO_SCELTA_A = PP.key_codes.A;
const TASTO_SCELTA_B = PP.key_codes.B;
const TESTO_COMANDI = "(premi A oppure B)";
const PADDING_TESTO = 95;
const PERCORSO_COPPIE = "assets/images/coppie_scelte.png";
const L_FRAME_COPPIE = 351;
const A_FRAME_COPPIE = 176;
const MARGINE_COPPIE_BOX = 10;

let immagine_box;
let immagine_icona;
let ss_coppie;

function preload_scelta(s) {
    immagine_box = PP.assets.image.load(s, PERCORSO_BOX);
    immagine_icona = PP.assets.image.load(s, PERCORSO_ICONA);
    ss_coppie = PP.assets.sprite.load_spritesheet(s,
        PERCORSO_COPPIE, L_FRAME_COPPIE, A_FRAME_COPPIE);
}

function create_scelta(s) {
    let dati = SCELTE[scelta_corrente];
    let testo = dati.testo + "\n\n" + TESTO_COMANDI;

    let icona = PP.assets.image.add(s, immagine_icona,
        X_ICONA, ALTEZZA - MARGINE_BASSO_ICONA, 0, 1);
    let x_box = X_ICONA + icona.geometry.display_width - SOVRAPPOSIZIONE_ICONA_BOX;
    let y_box_basso = ALTEZZA - MARGINE_BASSO_BOX;
    let y_centro_box = y_box_basso - A_BOX / 2;

    PP.assets.image.add(s, immagine_box, x_box, y_box_basso, 0, 1);
    crea_coppia(s, x_box, y_box_basso - A_BOX - MARGINE_COPPIE_BOX);
    PP.shapes.text_styled_add(s,
        x_box + PADDING_TESTO, y_centro_box, testo,
        DIMENSIONE_TESTO, "Arial", "normal", COLORE_TESTO, null, 0, 0.5);
}

function crea_coppia(s, x, y_basso) {
    let coppia = PP.assets.sprite.add(s, ss_coppie, x, y_basso, 0, 1);
    let nome = "coppia_" + scelta_corrente;
    PP.assets.sprite.animation_add_list(coppia, nome, [scelta_corrente], 1, 0);
    PP.assets.sprite.animation_play(coppia, nome);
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