export function campoBusca(dica: string): string {
  return `<div class="busca">
    <i class="bi bi-search"></i>
    <input id="busca" type="search" class="form-control" placeholder="${dica}" aria-label="${dica}">
  </div>`;
}