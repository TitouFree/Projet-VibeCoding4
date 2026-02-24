# Application Todo IA – spec.md

## 1. Description générale

Application web de liste de tâches construite en HTML, CSS et JavaScript (sans framework).  
Elle permet d’ajouter des tâches, de les marquer comme terminées, de les supprimer et de les conserver entre les sessions grâce au stockage local (localStorage).

---

## 2. Fonctionnalités

- Ajouter une nouvelle tâche via un champ texte + bouton “Ajouter”.
- Ajouter une tâche avec la touche Enter.
- Afficher la liste des tâches en cours.
- Marquer une tâche comme terminée (case à cocher).
- Afficher les tâches terminées avec un style différent (texte barré, couleur atténuée).
- Supprimer une tâche individuelle.
- Sauvegarder toutes les tâches (texte + état terminé ou non) dans `localStorage`.
- Recharger automatiquement les tâches sauvegardées au chargement de la page.

---

## 3. Composants de l’interface utilisateur (UI)

- **App Container**
  - Carte centrale contenant l’application Todo.

- **Header**
  - Titre principal de la page.
  - Sous‑titre expliquant le fonctionnement (tâches conservées en local).

- **Todo Input**
  - Champ texte (`input#new-task-input`) pour saisir une tâche.
  - Bouton (`button#add-task-btn`) pour ajouter la tâche.

- **Todo List**
  - Liste non ordonnée (`ul#tasks`) qui contient les éléments de tâches.

- **Task Item (une tâche)**
  - Case à cocher pour marquer la tâche comme terminée.
  - Texte de la tâche (`.task-text`).
  - Bouton de suppression (`.delete-btn`).

---

## 4. Structure technique (fichiers)

- `index.html`
  - Structure HTML principale.
  - Inclus `style.css` et `script.js`.

- `style.css`
  - Mise en page générale (fond, centrage, carte).
  - Styles du header, du formulaire d’ajout de tâches et de la liste.
  - Styles de l’état “terminé” (texte barré).
  - Styles du bouton d’ajout et du bouton de suppression.

- `script.js`
  - Logique de l’application (ajout, suppression, bascule terminé, persistance).

---

## 5. Stockage des données

- **Type de stockage** : `localStorage` du navigateur.
- **Clé utilisée** : `"todo-tasks"`.
- **Format** : tableau JSON de tâches.

Chaque tâche a la forme :

```js
{
  id: number,        // identifiant unique (Date.now())
  text: string,      // texte de la tâche
  completed: boolean // true si la tâche est terminée
}
## 6. Fonctions JavaScript clés
loadTasks()

Lit la clé "todo-tasks" dans localStorage.

Convertit la chaîne JSON en tableau de tâches.

Pour chaque tâche, appelle renderTask(task).

saveTasks()

Convertit le tableau tasks en JSON.

Écrit le résultat dans localStorage sous la clé "todo-tasks".

renderTask(task)

Crée les éléments DOM pour une tâche :

<li> avec la classe .task-item et l’attribut data-id.

<input type="checkbox"> pour l’état terminé.

<span class="task-text"> pour le texte.

<button class="delete-btn"> pour la suppression.

Ajoute les écouteurs d’événements pour :

la case à cocher (mise à jour de task.completed + style),

le bouton de suppression (retrait de la tâche + mise à jour du stockage).

addTask()

Récupère le texte du champ #new-task-input.

Ignore si le texte est vide ou seulement des espaces.

Crée un objet tâche (id, text, completed: false).

Ajoute la tâche au tableau tasks.

Appelle renderTask(task) puis saveTasks().

Réinitialise le champ input.
 
## 7. Gestion des événements
click sur #add-task-btn → appelle addTask().

keydown sur #new-task-input :

si e.key === "Enter" → appelle addTask().

change sur la case à cocher d’une tâche :

met à jour task.completed,

ajoute/enlève la classe .completed sur le texte,

appelle saveTasks().

click sur .delete-btn :

filtre la tâche dans le tableau tasks,

supprime l’élément <li> correspondant,

appelle saveTasks().

 ##   8. Extensions possibles (v2)
Bouton “Effacer les tâches terminées”.

Filtres d’affichage : Toutes / Actives / Terminées.

Mode sombre/clair.

Animation d’apparition / disparition des tâches.

Synchronisation entre plusieurs appareils via une API externe.