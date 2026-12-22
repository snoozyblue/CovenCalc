import type { Route } from "./+types/home";

export function meta({}: Route.MetaArgs) {
  return [{ title: "CovenCalc" }];
}

export default function RitualReference() {
  return (
    <>
      <div className="flex place-content-center">
        <h1>This is the Reference screen.</h1>
        This is very much a work in progress.
      </div>
    </>
  );
}
