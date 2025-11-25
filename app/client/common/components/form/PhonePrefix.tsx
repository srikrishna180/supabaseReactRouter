import AustralianFlag from "~/client/common/components/icons/AustralianFlag";

const PhonePrefix = () => {
  return (
    <div className="flex items-center gap-2">
      <div className="flex items-center gap-1.5 bg-gray-50 px-2 py-1 rounded border border-gray-200">
        <AustralianFlag />
        <span className="text-sm text-gray-600 font-medium">+61</span>
      </div>
      <span className="text-gray-300">|</span>
    </div>
  );
};

export default PhonePrefix;
