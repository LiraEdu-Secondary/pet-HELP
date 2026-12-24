import { useNavigate } from "react-router-dom";
import { Button } from "../ui/button";

type StepActionsProps = {
  isFirstStep: boolean;
  isLastStep: boolean;
  onBack: () => void;
};

export default function StepActions({
  isFirstStep,
  isLastStep,
  onBack,
}: StepActionsProps) {
  const navigate = useNavigate();

  function handleSecondaryClick() {
    if (isFirstStep) {
      navigate("/lost");
      return;
    }

    onBack();
  }

  return (
    <div className="flex justify-end gap-3">
      <Button
        type="button"
        variant="outline"
        onClick={handleSecondaryClick}
        className="h-auto cursor-pointer rounded-[10px] border-[1.5px] border-orange-500 px-6 py-3 text-[15px] font-semibold text-orange-500 hover:bg-orange-50 hover:text-orange-500"
      >
        {isFirstStep ? "Cancelar" : "Voltar"}
      </Button>

      <Button
        type="submit"
        variant="primary"
        className="h-auto cursor-pointer rounded-[10px] px-6 py-3 text-[15px] font-semibold"
      >
        {isLastStep ? "Publicar alerta" : "Continuar"}
      </Button>
    </div>
  );
}
