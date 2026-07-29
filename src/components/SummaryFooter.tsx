import { formatPrice } from "../helpers/formatPrice";
import DelPrice from "./DelPrice";
import ItemBadge from "./ItemBadge";

export default function SummaryFooter() {
  return (
    <div className="pt-2 flex-1">
      {/* warranty + checkout*/}
      <div className="group">
        {/* warranty section */}
        <div className="flex items-center justify-between pt-6">
          {/* warranty logo */}
          <img
            src={"/src/assets/images/warinty-ptach.png"}
            className="w-32 object-contain"
          />

          {/* warranty contetn side */}
          <div className="flex flex-col gap-2 pt-6">
            <ItemBadge content="as low as $19.19/mo" className="self-end" />

            <div className="flex items-center gap-2">
              <DelPrice
                className="text-xl text-gray-400 font-semibold"
                content={formatPrice(238.81)}
              />

              <p className="text-2xl text-priamry font-bold">
                {formatPrice(187.89)}
              </p>
            </div>
          </div>
        </div>

        {/* checkout  */}
        <div className="flex flex-col gap-1 items-center text-center pt-4">
          <p className="text-xs text-[#0AA288]">
            Congrats! You’re saving $50.92 on your security bundle!
          </p>
          {/* checkout button */}
          <button className="w-full bg-priamry p-3 text-center rounded-sm text-white">
            Checkout
          </button>
          <a
            href="#"
            className="underline hover:underline hover:text-blue-700 text-xs text-[#484848]"
          >
            Save my system for later
          </a>
        </div>
      </div>
    </div>
  );
}
