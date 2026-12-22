import type { Route } from "./+types/home";

export function meta({}: Route.MetaArgs) {
  return [{ title: "CovenCalc" }];
}

export default function CreateCoven() {
  return (
    <>
      <div className="flex place-content-center">
        <h1>This is the Create Coven screen.</h1>
        This is very much a work in progress.
      </div>
    </>
  );
}

export function DeleteCoven() {
  return null;
}

export function EditCoven() {
  return null;
}

export function CreateCabalist() {
  return null;
}

export function DeleteCabalist() {
  return null;
}

export function EditCabalist() {
  return null;
}
