import type { Route } from "./+types/home";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "CovenCalc" },
    { name: "description", content: "Welcome to React Router!" },
  ];
}

export default function Home() {
  return (
    <>
      <div className="flex place-content-center">
        <h1>Welcome to CovenCalc!</h1>
        This is very much a work in progress.
      </div>
    </>
  );
}
