import { useTranslation } from "../../hooks/useTranslations";

export default function EmptySummary() {
  const { t } = useTranslation();

  return (
    <div className="flex flex-col items-center justify-center py-12 text-center">
      <p className="text-gray-400 text-sm">
        {t("orderSummary.noItemsSelected")}
      </p>
      <p className="text-gray-500 text-xs pt-1">
        {t("orderSummary.chooseItems")}
      </p>
    </div>
  );
}
