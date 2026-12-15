/** Datas do conteúdo ("AAAA-MM-DD" ou "AAAA-MM-DD HH:MM") exibidas no fuso de Brasília. */
function parse(s: string) {
  const [d, t] = s.split(/[T ]/);
  return new Date(`${d}T${t ?? "12:00"}:00-03:00`);
}
export function formatDate(s: string, withTime = false) {
  return new Intl.DateTimeFormat("pt-BR", {
    dateStyle: "long",
    ...(withTime && /[T ]/.test(s) ? { timeStyle: "short" } : {}),
    timeZone: "America/Sao_Paulo",
  }).format(parse(s));
}
export function formatShort(s: string) {
  return new Intl.DateTimeFormat("pt-BR", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "America/Sao_Paulo",
  }).format(parse(s));
}
