import { action, createAsync, query, useSubmissions } from "@solidjs/router";
import { For, Show } from "solid-js";
import prisma from "../lib/db";
import type { Comment } from '@prisma/client';
// le probleme ici c est que dans la todo on avait juste besoin d un tableau et la on a besoin d un dict avec les 3 article comme key . 
// 
console.log('prisma:', prisma);
console.log('prisma.comment:', prisma?.comment);
const AllComments: Record<string, string[]> = {};// dictionnaire avec le key : lien de l article et le contenue , tablrau de chaine de caractere . 
export const getComment = query(async (slug: string) => {
    const comments: Comment[] = await prisma.comment.findMany({
        where: { slug },
        orderBy: { createdAt: 'asc' }
    });

    return comments.map(c => c.text);

}, 'getTasks');

export const addComment = action(async (form: FormData) => {
    "use server";
    const slug = form.get("slug") as string;
    const text = form.get("text") as string;
    if (slug && text) {
        await prisma.comment.create({
            data: { slug, text }
        });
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