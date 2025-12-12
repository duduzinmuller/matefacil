interface VisualNumberProps {
  value: number;
  type?: "blocks" | "money" | "measurement" | "percentage";
  percentageData?: {
    originalValue?: number;
    percentage: number;
    isDiscount: boolean;
  };
}

export function VisualNumber({
  value,
  type = "blocks",
  percentageData,
}: VisualNumberProps) {
  if (type === "blocks") {
    return <BlocksRepresentation value={value} />;
  }

  if (type === "money") {
    return <MoneyRepresentation value={value} />;
  }

  if (type === "measurement") {
    return <MeasurementRepresentation value={value} />;
  }

  if (type === "percentage" && percentageData) {
    return <PercentageRepresentation percentageData={percentageData} />;
  }

  return null;
}

function BlocksRepresentation({ value }: { value: number }) {
  const getMilhares = (n: number) => Math.floor(n / 1000);
  const getCentenas = (n: number) => Math.floor((n % 1000) / 100);
  const getDezenas = (n: number) => Math.floor((n % 100) / 10);
  const getUnidades = (n: number) => n % 10;

  const renderCubes = (count: number, color: string, label: string) => {
    if (count === 0) return null;

    return (
      <div className="flex flex-col items-center gap-2">
        <div className="text-sm font-semibold text-gray-700">{label}</div>
        <div className="flex flex-wrap gap-1 justify-center max-w-[200px]">
          {Array.from({ length: count }).map((_, i) => (
            <div
              key={i}
              className={`w-12 h-12 ${color} rounded border-2 border-gray-700 flex items-center justify-center font-bold text-white shadow-md`}
            >
              {label === "Milhar"
                ? "1000"
                : label === "Centena"
                ? "100"
                : label === "Dezena"
                ? "10"
                : "1"}
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="flex flex-wrap gap-6 p-4 bg-white rounded-lg border-2 border-gray-300">
      {renderCubes(getMilhares(value), "bg-purple-500", "Milhar")}
      {renderCubes(getCentenas(value), "bg-blue-500", "Centena")}
      {renderCubes(getDezenas(value), "bg-green-500", "Dezena")}
      {renderCubes(getUnidades(value), "bg-yellow-500", "Unidade")}
    </div>
  );
}

function MoneyRepresentation({ value }: { value: number }) {
  const reais = Math.floor(value);
  const centavos = Math.round((value - reais) * 100);

  return (
    <div className="flex flex-col gap-4 p-4 bg-green-50 rounded-lg border-2 border-green-500">
      <div className="text-2xl font-bold text-green-700">
        R$ {value.toFixed(2)}
      </div>
      <div className="flex gap-4">
        {reais > 0 && (
          <div className="flex flex-col items-center gap-2">
            <div className="text-sm font-semibold">Reais</div>
            <div className="flex flex-wrap gap-1 max-w-[300px]">
              {Array.from({ length: Math.min(reais, 10) }).map((_, i) => (
                <div
                  key={i}
                  className="w-16 h-10 bg-green-600 rounded border-2 border-green-800 flex items-center justify-center text-white font-bold text-xs"
                >
                  R$ 1
                </div>
              ))}
              {reais > 10 && (
                <div className="text-sm text-gray-600">... +{reais - 10}</div>
              )}
            </div>
          </div>
        )}
        {centavos > 0 && (
          <div className="flex flex-col items-center gap-2">
            <div className="text-sm font-semibold">Centavos</div>
            <div className="flex flex-wrap gap-1 max-w-[200px]">
              {Array.from({ length: Math.min(centavos, 10) }).map((_, i) => (
                <div
                  key={i}
                  className="w-10 h-10 bg-orange-400 rounded-full border-2 border-orange-600 flex items-center justify-center text-white font-bold text-xs"
                >
                  ¢
                </div>
              ))}
              {centavos > 10 && (
                <div className="text-sm text-gray-600">
                  ... +{centavos - 10}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function MeasurementRepresentation({ value }: { value: number }) {
  return (
    <div className="flex flex-col gap-3 p-4 bg-blue-50 rounded-lg border-2 border-blue-500">
      <div className="text-2xl font-bold text-blue-700">{value}</div>
      <div className="relative w-full h-8 bg-gray-200 rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-blue-400 to-blue-600 transition-all duration-300"
          style={{ width: `${Math.min((value / 100) * 100, 100)}%` }}
        />
      </div>
      <div className="flex justify-between text-xs text-gray-600">
        <span>0</span>
        <span>{value}</span>
      </div>
    </div>
  );
}

function PercentageRepresentation({
  percentageData,
}: {
  percentageData: {
    originalValue?: number;
    percentage: number;
    isDiscount: boolean;
  };
}) {
  const { originalValue, percentage, isDiscount } = percentageData;

  return (
    <div
      className={`p-6 rounded-lg border-2 ${
        isDiscount ? "bg-red-50 border-red-500" : "bg-green-50 border-green-500"
      }`}
    >
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <span className="text-4xl">{isDiscount ? "🏷️" : "📈"}</span>
          <div>
            <div className="text-3xl font-bold text-gray-800">
              {percentage}%
            </div>
            <div
              className={`text-sm font-semibold ${
                isDiscount ? "text-red-700" : "text-green-700"
              }`}
            >
              {isDiscount ? "DESCONTO" : "AUMENTO"}
            </div>
          </div>
        </div>
        {originalValue && (
          <div className="text-right">
            <div className="text-xs text-gray-600">Valor Original</div>
            <div className="text-xl font-bold text-gray-800">
              R$ {originalValue.toFixed(2)}
            </div>
          </div>
        )}
      </div>

      <div className="relative w-full h-6 bg-gray-200 rounded-full overflow-hidden">
        <div
          className={`h-full transition-all duration-300 ${
            isDiscount
              ? "bg-gradient-to-r from-red-400 to-red-600"
              : "bg-gradient-to-r from-green-400 to-green-600"
          }`}
          style={{ width: `${Math.min(percentage, 100)}%` }}
        />
      </div>

      <div className="mt-2 flex justify-between text-xs text-gray-600">
        <span>0%</span>
        <span className="font-bold">{percentage}%</span>
        <span>100%</span>
      </div>
    </div>
  );
}
