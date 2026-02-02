import Image from "next/image";
import Timetable from "@/components/timetable";
import TimetablePage from "@/components/header";

export default function Home() {
  return (
    <div>
      <TimetablePage/>
      <Timetable />
    </div>
  );
}
