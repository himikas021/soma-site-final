import TileFx from "./TileFx";
import DotField from "./DotField";
import { PhoneTap, SessionPlayer, CheckInChat, BodyCheckIn } from "./Mockups";
import RoiGauge from "./RoiGauge";
import WeeklyProgress from "./WeeklyProgress";

function Tile({ title, bg, big, soft, layer, className = "", children }) {
  return (
    <TileFx bg={bg} soft={soft} className={className}>
      {layer}
      <h3 className={`relative z-10 whitespace-pre-line px-5 pt-8 md:px-10 font-normal leading-[1.5] tracking-[0.03em] text-[#164246] ${big ? "text-[22px] lg:text-[30px]" : "text-[22px] lg:text-[24px]"}`}>
        {title}
      </h3>
      <div className="relative z-10">{children}</div>
    </TileFx>
  );
}

export default function Bento() {
  return (
    <div className="space-y-6">
      <div className="grid gap-6 lg:grid-cols-[2fr_1fr]">
        <Tile
          title={"NFCトークンに触れるだけで\n3分間のソマティック・ケアを開始"}
          big
          bg="tile-sweep"
          soft
          className="min-h-[640px] lg:min-h-[780px]"
        >
          <div className="mt-12 flex items-end justify-center gap-8 px-6 pb-10 md:justify-start md:pl-16">
            <div className="hidden md:block"><PhoneTap /></div>
            <div className="md:hidden"><PhoneTap /></div>
            <div className="hidden translate-y-[-40px] xl:block"><SessionPlayer /></div>
          </div>
        </Tile>
        <Tile title={"組織の活力を\nひと目で把握"} bg="tile-rise" className="min-h-[640px] lg:min-h-[780px]">
          <div className="px-8 pb-8 pt-10"><WeeklyProgress /></div>
        </Tile>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <Tile title={"体チェックイン"} bg="tile-lines" soft className="min-h-[560px] lg:min-h-[680px]">
          <div className="flex justify-center px-6 pb-10 pt-12"><BodyCheckIn /></div>
        </Tile>
        <Tile title={"評価されない、\n急かされない時間"} bg="tile-dots" layer={<DotField />} className="min-h-[560px] lg:min-h-[680px]">
          <div className="flex justify-center px-6 pb-10 pt-12"><CheckInChat /></div>
        </Tile>
        <Tile title={"見えない損失を\n可視化するROI"} bg="tile-roi" className="roi-tile min-h-[560px] lg:min-h-[680px]">
          <div className="px-8 pb-10 pt-14"><RoiGauge /></div>
        </Tile>
      </div>
    </div>
  );
}
