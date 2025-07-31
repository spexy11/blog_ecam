import { A } from "@solidjs/router";
import Counter from "~/components/Counter";
import banner from '../Assets/ecamBAnner.jpeg';

export default function About() {
  return (
    <main class="text-center mx-auto text-gray-700 p-4">
      <img class="img" src={banner} alt="site banner" />
      <div style={{ "margin-left": "20%" }} class="grid grid-cols-4 gap-10 my-4">
        <div class=" bg-white p-4 text-center shadow-md rounded-md">
          <p>Dans un projet SolidJS, la balise  dans ton fichier app.tsx (ou app.tsc, probablement une typo) est utilisée pour gérer le rendu asynchrone, notamment lorsqu’un composant enfant charge des données ou du code de manière asynchrone (par exemple avec createResource, lazy, etc.).</p>

        </div>
        <div class=" bg-white p-4 text-center shadow-md rounded-md">
          <p>Dans un projet SolidJS, la balise  dans ton fichier app.tsx (ou app.tsc, probablement une typo) est utilisée pour gérer le rendu asynchrone, notamment lorsqu’un composant enfant charge des données ou du code de manière asynchrone (par exemple avec createResource, lazy, etc.).</p>

        </div>
        <div class=" bg-white p-4 text-center shadow-md rounded-md">
          <p>Dans un projet SolidJS, la balise  dans ton fichier app.tsx (ou app.tsc, probablement une typo) est utilisée pour gérer le rendu asynchrone, notamment lorsqu’un composant enfant charge des données ou du code de manière asynchrone (par exemple avec createResource, lazy, etc.).</p>

        </div>
      </div>

    </main>
  );
}
