export type Task = {
  id: string;
  title: string;
  done: boolean;
  priority: 'low' | 'medium' | 'high';
  notes: string;
};


export const tasks = $state<Task[]>([
  {
    id: crypto.randomUUID(),
    title: 'First task',
    done: false,
    priority: 'medium',
    notes: '<p>Click AI Generate ✨</p>'
  }
]);


export let selectedTaskId = $state<string | null>(null);


export let selectedTask = $derived(() =>
  tasks.find(t => t.id === selectedTaskId)
);


export function addTask() {
  tasks.push({
    id: crypto.randomUUID(),
    title: 'New task',
    done: false,
    priority: 'low',
    notes: ''
  });
}


export function removeTask(id: string) {
  const i = tasks.findIndex(t => t.id === id);
  if (i !== -1) tasks.splice(i, 1);
  if (selectedTaskId === id) selectedTaskId = null;
}


export function moveTask(index: number, dir: -1 | 1) {
  const ni = index + dir;
  if (ni < 0 || ni >= tasks.length) return;
  [tasks[index], tasks[ni]] = [tasks[ni], tasks[index]];
}
