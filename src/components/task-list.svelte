<script lang="ts">
import { flip } from 'svelte/animate';
import { tasks, selectedTaskId, addTask, removeTask, moveTask } from '../lib/tasks';
</script>


<section class="list">
<h3>Tasks</h3>


<button on:click={addTask}>+ Add</button>


{#each tasks as task, i (task.id)}
<div class="item" animate:flip>
<span on:click={() => selectedTaskId = task.id}>{task.title}</span>


<div class="actions">
<button on:click={() => moveTask(i, -1)}>↑</button>
<button on:click={() => moveTask(i, 1)}>↓</button>
<button on:click={() => removeTask(task.id)}>✕</button>
</div>
</div>
{/each}
</section>


<style>
.list {
width: 260px;
padding: 12px;
border-right: 1px solid #334155;
}


.item {
display: flex;
justify-content: space-between;
padding: 6px;
margin-top: 6px;
background: #020617;
}


.actions button {
margin-left: 4px;
}
</style>