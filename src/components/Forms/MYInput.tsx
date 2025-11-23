"use client";

import { Controller, useFormContext } from "react-hook-form";

type TMTInputProps = {
  name: string;
  type?: string;
  placeholder: string;
};

const MYInput = ({ name, type = "text", placeholder }: TMTInputProps) => {
  const {
    control,
    formState: { errors },
  } = useFormContext();

  return (
    <div>
      <Controller
        control={control}
        name={name}
        render={({ field }) => (
          <input
            {...field}
            type={type}
            placeholder={placeholder ?? ""}
            className={`w-full px-4 py-2 rounded-md border ${
              errors[name]
                ? "border-red-500 dark:border-red-400"
                : "border-border"
            } 
                text-gray-800 dark:text-gray-200 
                placeholder-gray-400 dark:placeholder-gray-500
                focus:outline-none hover:border-primary focus:border-primary
                transition-all duration-200 ease-in-out 
                             bg-white-shed dark:bg-dark-shed outline-none 
                
              `}
          />
        )}
      />
      {errors[name] && (
        <p className="text-red-600 text-sm 2xl:text-base mt-1">
          {(errors[name]?.message as string) || "Invalid input"}
        </p>
      )}
    </div>
  );
};

export default MYInput;
