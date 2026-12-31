import type { Route } from "./+types/home";
import { Welcome } from "../welcome/welcome";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Happy New Year, My Love ❤️" },
    { name: "description", content: "A New Year wish for my wife and life partner." },
  ];
}

export default function Home() {
  return <Welcome />;
}
