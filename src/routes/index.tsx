import { A } from "@solidjs/router";
import Counter from "~/components/Counter";
import banner from '../Assets/ecamBAnner.jpeg';



export default function Home() {
  return (
    <main class="text-center mx-auto text-gray-700 p-4">
      <img class="img" src={banner} alt="site banner" />
      <div style={{ "margin-left": "20%" }} class="grid grid-cols-4 gap-10 my-4">
        <div class=" bg-white p-4 text-center shadow-md rounded-md">
          <h1 class="text-xl font-bold mb-2">Informatique</h1>
          <p class="text-gray-700 mb-4">
            master en informatique indus
          </p>
          <a
            href="/info"
            class="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded inline-block"
          >
            View
          </a>

        </div>
        <div class=" bg-white p-4 text-center shadow-md rounded-md">
          <h1 class="text-xl font-bold mb-2">Construction</h1>
          <p class="text-gray-700 mb-4">
            master en construction indus
          </p>
          <a
            href="/constru"
            class="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded inline-block"
          >
            View
          </a>

        </div>
        <div class=" bg-white p-4 text-center shadow-md rounded-md">
          <h1 class="text-xl font-bold mb-2">electro mecanique </h1>
          <p class="text-gray-700 mb-4">
            master en electro meca  indus
          </p>
          <a
            href="/elec_meca"
            class="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded inline-block"
          >
            View
          </a>

        </div>
      </div>


    </main>
  );
}
