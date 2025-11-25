import Location from "~/client/common/components/icons/Location";
import Loding from "~/client/common/components/icons/Loding";

const GeoLocationButton = ({
  handleUseCurrentLocation,
  isLoadingLocation,
}: {
  handleUseCurrentLocation: () => void;
  isLoadingLocation: boolean;
}) => {
  return (
    <button
      type="button"
      onClick={handleUseCurrentLocation}
      disabled={isLoadingLocation}
      className="text-sm text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1.5 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
    >
      {isLoadingLocation ? (
        <>
          <Loding />
          <span>Getting location...</span>
        </>
      ) : (
        <>
          <Location className="w-4 h-4" />
          <span>Use my current location</span>
        </>
      )}
    </button>
  );
};

export default GeoLocationButton;
