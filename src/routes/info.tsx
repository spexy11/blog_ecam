import banner from '../Assets/banner.gif';
import Comments from "~/components/Comments";


export default function InfoPage() {
    return (
        <main class="text-center mx-auto text-gray-700 p-4">

            <img class="img" src={banner} alt="site banner" />
            <h1 class="text-2xl font-bold">Informatique</h1>
            <div class=" border p-4 text-center shadow-md rounded-md">
                <p  >En bachelier, l’étudiant aborde de nombreuses matières scientifiques et technologiques.  Cette culture générale lui permettra tout au long de sa carrière de mieux comprendre les besoins exprimés par les utilisateurs ce qui est reconnu comme étant un facteur clé de la réussite de tout projet informatique.

                    En 1ère et 2ème tout étudiant est également initié à l’informatique mais dès la fin de la 2ème, les étudiants qui sont intéressés par ce domaine, peuvent approfondir certains sujets et mener des projets.  En 3ème bac, en choisissant le génie électrique, l’étudiant est plongé dans les matières électroniques et informatiques pour acquérir les compétences en base de données, programmation objet, en technologies web, … nécessaires au 1er stage en entreprise qui a lieu en fin d’année.

                    En master, on s’oriente vers des problématiques plus pointues : les architectures, la qualité, le développement web et mobile, l’intelligence artificielle, l’internet des objets, le cloud computing, la programmation parallèle, la conception et la gestion de réseaux.</p>
            </div>
            <Comments slug="informatique" />
        </main>
    );
}