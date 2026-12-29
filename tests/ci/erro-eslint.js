// Erro proposital do ESLint: falta a prop "key" (react/jsx-key)
export default function ErroEslint() {
  return ["a", "b"].map((item) => <li>{item}</li>);
}
