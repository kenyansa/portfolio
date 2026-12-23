import { Screen } from "../../components/screen";
import { upliftaConnect, upliftaField } from "./screens";

/** Hangs over the end of a colour band. What follows needs room at its top. */
export function UpliftaScreens() {
  return (
    <div className="screens-rise relative -mb-14 pr-[12%] sm:-mb-20">
      <Screen image={upliftaConnect} first />
      <Screen image={upliftaField} className="absolute right-0 -bottom-6 w-[27%]" />
    </div>
  );
}
