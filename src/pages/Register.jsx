import {
  FieldGroup,
  FieldSet,
  Field,
  FieldLabel,
  FieldSeparator,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { StepComponent } from "@/components/StepComponent";
import { DatePickerSimple } from "@/components/DatePicker";
import { SelectGender } from "@/components/SelectGender";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const navigate = useNavigate();
  const steps = [
    { id: 0, title: "Dados do aluno", component: "" },
    { id: 1, title: "Acesso", component: "" },
    { id: 2, title: "Dados do responsável", component: "" },
    { id: 3, title: "Endereço", component: "" },
    { id: 4, title: "Contato", component: "" },
  ];

  const [step, setStep] = useState(0);
  //const CurrentStep = steps[step - 1].component;

  function nextStep() {
    if (step >= steps.length) {
      console.log("Formulário Enviado!!!");
    } else {
      const stepLimit = step >= steps.length - 1 ? step : step + 1;
      setStep(stepLimit);
    }
  }

  function previousStep() {
    if (step > 0) {
      setStep(step - 1);
    }
  }

  return (
    <div className="w-full flex justify-center px-2 sm:px-4">
      <div className="w-[90%] max-w-4xl md:w-full mt-20 mb-20 border border-foreground p-4 rounded-md space-y-4">
        <h1 className="text-cyan-400 text-2xl font-black">Cadastro de aluno</h1>

        <div className="space-y-1">
          <p className="font-normal text-sm">
            Etapa {step + 1} de {steps.length}: {steps[step].title}
          </p>
          {steps.length > 0 && <StepComponent steps={steps} step={step} />}
        </div>

        <h2 className="text-lg font-bold text-cyan-300">{steps[step].title}</h2>
        <form>
          <FieldGroup>
            <FieldSet>
              <FieldGroup className="grid grid-cols-1 md:grid-cols-2">
                <Field className="-space-y-1">
                  <FieldLabel htmlFor="input-name">Nome</FieldLabel>
                  <Input
                    id="input-name"
                    placeholder="Digite seu nome"
                    required
                  />
                </Field>

                <Field className="-space-y-1">
                  <FieldLabel htmlFor="input-email">Email</FieldLabel>
                  <Input
                    id="input-email"
                    placeholder="name@example.com.br"
                    required
                  />
                </Field>

                <DatePickerSimple />

                <Field className="-space-y-1">
                  <FieldLabel htmlFor="input-gender">Gênero</FieldLabel>
                  <SelectGender id="input-gender" />
                </Field>
              </FieldGroup>
            </FieldSet>

            <FieldSeparator />

            <Field className="place-content-between" orientation="horizontal">
              <Button
                onClick={() => navigate("/")}
                variant="outline"
                type="button"
              >
                Cancelar
              </Button>
              <div className="space-x-4">
                {step > 0 && <Button onClick={previousStep}>Anterior</Button>}
                <Button onClick={nextStep} type="submit">
                  {step == steps.length - 1 ? "Enviar" : "Próximo"}
                </Button>
              </div>
            </Field>
          </FieldGroup>
        </form>
      </div>
    </div>
  );
}
