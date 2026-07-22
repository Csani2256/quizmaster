export function groupByVariation<T extends { subcategoryId: number | null; questionTypeId: number | null }>(items: T[]): Map<string, T[]> {
  const groups = new Map<string, T[]>();
  for (const item of items) {
    const key = `${item.subcategoryId}-${item.questionTypeId}`;
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key)!.push(item);
  }
  return groups;
}

export function selectDiverse<T extends { id: number; subcategoryId: number | null; questionTypeId: number | null }>(items: T[], count: number): T[] {
  const groups = groupByVariation(items);
  const selected: T[] = [];
  const usedKeys = new Set<string>();
  for (const [key, group] of groups) {
    if (selected.length >= count) break;
    selected.push(group[Math.floor(Math.random() * group.length)]);
    usedKeys.add(key);
  }
  if (selected.length < count) {
    const usedIds = new Set(selected.map(s => s.id));
    const remaining = items.filter(i => !usedIds.has(i.id)).sort(() => Math.random() - 0.5);
    for (const item of remaining) {
      if (selected.length >= count) break;
      selected.push(item);
    }
  }
  return selected.sort(() => Math.random() - 0.5);
}
