import type { Route } from "./+types/home";

export function meta({}: Route.MetaArgs) {
  return [{ title: "CovenCalc" }];
}

export default function CreateAccount() {
  return (
    <>
      <div className="flex place-content-center">
        <h1>This is the Create Account screen.</h1>
        This is very much a work in progress.
      </div>
    </>
  );
}

export function DeleteAccount() {
  return null;
}

export function EditAccount() {
  return null;
}
