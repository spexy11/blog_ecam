import { action, createAsync, query, useSubmissions } from "@solidjs/router";
import { For, Show } from "solid-js";
// le probleme ici c est que dans la todo on avait juste besoin d un tableau et la on a besoin d un dict avec les 3 article comme key . 
// 
const AllComments: Record<string, string[]> = {};// dictionnaire avec le key : lien de l article et le contenue , tablrau de chaine de caractere . 
const getComment = query(async (slug: string) => {
    'use server'
    return AllComments[slug] || []
}, 'getTasks')

export const addComment = action(async (form: FormData) => {
    "use server";
    const slug = form.get("slug") as string;
    const text = form.get("text") as string;
    if (slug && text) {
        AllComments[slug] = AllComments[slug] || [];
        AllComments[slug].push(text);
    }
});

export default function Comments(props: { slug: string }) {
    const comments = createAsync(() => getComment(props.slug));
    const submissions = useSubmissions(addComment);
    const pendingComments = () => {
        return Array.from(submissions.entries()).map(([_, submission]) => {
            return submission.input[0].get("text") as string;
        });
    };
    const allComments = () => [
        ...(comments() ?? []),
        ...pendingComments()
    ];

    return (
        <div class="my-4">
            <h1>Commentaires</h1>
            <form method="post" action={addComment}>
                <input type="hidden" name="slug" value={props.slug} />
                <input name="text" placeholder="Votre commentaire" class="inpt border rounded-l-xl" />
                <button class="btn">Envoyer</button>
            </form>

            <Show when={submissions.pending}>Ajout en cours...</Show>

            <ul>
                <For each={allComments()}>
                    {(comment) => <li>{comment}</li>}
                </For>
            </ul>
        </div>
    );
}
// commentaire fonctionnel mais temp d attente enorme , fut utliser submissions  . 