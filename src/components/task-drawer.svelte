<script lang="ts">
import { slide } from 'svelte/transition';
import DOMPurify from 'dompurify';
import { selectedTask } from '@/lib/tasks';
import { generateDescription } from '@/lib/ai';


let loading = false;
let error = '';


async function aiGenerate() {
if (!selectedTask) return;
loading = true;
error = '';
try {
selectedTask.notes = await generateDescription();
} catch (e) {
error = 'Failed to generate';
}
loading = false;
}


$: safeHtml = selectedTask
? DOMPurify.sanitize(selectedTask.notes)
: '';
</script>


{#if selectedTask}
<div class="drawer" in:slide={{ x: 300 }} out:slide={{ x: 300 }}>
<h3>Details</h3>


<label>Title
<input bind:value={selectedTask.title} />
</label>


<label>
<input type="checkbox" bind:checked={selectedTask.done} /> Done
</label>


<label>Priority
<select bind:value={selectedTask.priority}>
<option value="low">Low</option>
<option value="medium">Medium</option>
<option value="high">High</option>
</select>
</label>


<button on:click={aiGenerate} disabled={loading}>
{loading ? 'Generating...' : 'Generate description'}
</button>


{#if error}
<p class="error">{error}</p>
{/if}


<h4>Preview</h4>
<div class="preview" {@html safeHtml}></div>
</div>
{/if}


<style>
.drawer {
width: 300px;
padding: 12px;
border-left: 1px solid #334155;
}


.preview {
background: #020617;
padding: 8px;
margin-top: 8px;
}


.error {
color: #f87171;
}
</style>