import { useNavigate } from "react-router-dom";
import {
  FieldGroup,
  FieldSet,
  FieldDescription,
  Field,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
//import { useState } from "react";
import "./App.css";

function App() {
  //const [login, setLogin] = useState("");
  //const [password, setPassword] = useState("");

  const navigate = useNavigate();

  function onRegisterClick() {
    navigate("/register");
  }

  return (
    <div className="w-100 px-4 mx-auto mt-20 flex flex-col gap-4">
      <h1 className="w-full text-2xl font-black text-center text-cyan-400">
        LOGIN
      </h1>
      <div className="w-full border border-foreground bg-gray-900 rounded-md p-4 flex flex-col items-center gap-2">
        <FieldSet className="w-full max-w-xs">
          <FieldGroup>
            <Field>
              <FieldLabel htmlFor="username">Username</FieldLabel>
              <Input id="username" type="text" placeholder="Max Leiter" />
              <FieldDescription>
                Choose a unique username for your account.
              </FieldDescription>
            </Field>
            <Field>
              <FieldLabel htmlFor="password">Password</FieldLabel>
              <FieldDescription>
                Must be at least 8 characters long.
              </FieldDescription>
              <Input id="password" type="password" placeholder="••••••••" />
            </Field>
          </FieldGroup>
        </FieldSet>
        <Button className="w-40 mt-4">Entrar</Button>
        <p
          onClick={onRegisterClick}
          className="cursor-pointer text-[12px] text-accent-foreground font-light underline underline-offset-2"
        >
          Criar conta
        </p>
      </div>
    </div>
  );
}

export default App;
