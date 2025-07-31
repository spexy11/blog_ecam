import { action, createAsync, query, useSubmissions } from "@solidjs/router";

import { For, Show } from "solid-js";

const tasks: string[] = ['Wake up']
// pour les classes tailwind : https://tailwind.build/classes/display/flex
// query:

// - S'assure qu'une fonction n'est executée qu'une seule fois par requête

// - Permet l'invalidation à distance: revalidate 'getTasks' force la réexécution

const getTasks = query(async () => {

    'use server'

    return tasks

}, 'getTasks')

// action transforme une fonction pour qu'elle puisse répondre à

// une soumission de formulaire

// et revalide toutes les queries (par défaut)

// 'use server':

// client: requête vers le serveur qui exécute addTask

// server: exécution normale

const addTask = action(async (form: FormData) => {

    'use server'

    const newTask = form.get('task') as string

    if (newTask) {

        tasks.push(newTask)

    }

})

const removeTask = action(async (index: number) => {

    'use server'

    tasks.splice(index, 1)

})

export default function Home() {

    const tasks = createAsync(() => getTasks())

    const submissions = useSubmissions(addTask)

    const deletions = useSubmissions(removeTask)

    const allTasks = () => {

        const pending = Array.from(submissions.entries()).map(([_id, submission]) => {

            return submission.input[0].get('task') as string

        })

        const removing = Array.from(deletions.entries()).map(([_id, deletion]) => {

            return deletion.input[0]

        })

        return [...(tasks() ?? []), ...pending].filter((_task, index) => {

            if (removing.includes(index)) {

                return false

            }

            return true

        })

    }

    return (
        <main>
            <h1>Hello World</h1>
            <form method="post" action={addTask}>
                <label>Task <input class="border" name="task" /></label>
                <button class="border">Submit</button>
            </form>
            <Show when={submissions.pending}>

                Soumission en cours
            </Show>
            <For each={allTasks()}>

                {(task, index) => (
                    <li>

                        {task}
                        <form method="post" action={removeTask.with(index())}>
                            <button>Delete</button>
                        </form>
                    </li>

                )}
            </For>
        </main>

    );

}

