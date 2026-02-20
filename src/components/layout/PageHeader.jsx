import { Button, TextInput } from "flowbite-react";

export default function PageHeader({
  title,
  subtitle,
  searchPlaceholder,
  actionLabel,
  onActionClick,
}) {
  return (
    <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
      <div>
        <h1 className="text-xl font-semibold">{title}</h1>
        {subtitle && (
          <p className="text-sm text-gray-500">{subtitle}</p>
        )}
      </div>

      <div className="flex w-full gap-2 md:w-auto">
        {searchPlaceholder && (
          <TextInput
            className="w-full md:w-72"
            placeholder={searchPlaceholder}
          />
        )}

        {actionLabel && (
          <Button onClick={onActionClick}>
            {actionLabel}
          </Button>
        )}
      </div>
    </div>
  );
}