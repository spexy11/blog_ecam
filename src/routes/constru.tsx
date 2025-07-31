import Comments from '~/components/Comments';
import banner from '../Assets/construction_banner.jpg';
export default function Constru() {
    return (
        <main class="text-center mx-auto text-gray-700 p-4">
            <img class="img" src={banner} alt="site banner" />
            <h1 class="text-2xl font-bold">Construction </h1>
            <div class=" border p-4 text-center shadow-md rounded-md">
                <p  >L’ingénieur industriel à orientation électromécanique est avant tout polyvalent avec un solide bagage technique lui permettant d’avoir une vision globale dans les domaines de la conception mécanique, de la thermique, des matériaux, de la mise en œuvre, production et contrôle de pièces, de l’électrotechnique, des énergies, ainsi que de l’automatisation.

                    Il/elle peut concevoir et dimensionner, en respectant le cadre réglementaire relatif à la sécurité et à la qualité (respect des normes, directives, standardisation,…), en optimisant les coûts, des éléments simples destinés à être intégrés dans des systèmes plus complexes, ou bien concevoir ces systèmes complexes en sélectionnant leurs composants auprès de fournisseurs et en les assemblant pour former des installations dont il/elle assurera le contrôle de la fabrication. Une fois ces installations en service, il/elle en assurera également la maintenance et la fiabilisation pour en augmenter la disponibilité et ce en supervisant au quotidien des équipes de technicien(ne)s spécialisé(e)s.</p>
            </div>
            <Comments slug="construction" />



        </main>
    );

}
