import { redirect } from "next/navigation";
import { Mark } from "@/components/Icon";
import { StartForm } from "@/components/StartForm";
import { BRAND } from "@/lib/brand";
import { OPEN_CLASSES } from "@/lib/catalog";
import { boxStyle } from "@/lib/crop";
import { currentStudent } from "@/lib/student";
import { UNITS } from "@/content/units";

export default async function Home() {
  if (await currentStudent()) redirect("/books");
  const measurement = await UNITS.measurement();
  const part = measurement.lessons[0].learn[2];
  return (
    <main className="start">
      <div className="start-main">
        <p className="brand"><Mark size={36} />{BRAND}</p>
        <h1>Your school book, with a teacher beside every page.</h1>
        <p className="lead">Read the real page, hear it explained in English or Tamil, ask your doubts, and finish the book’s own exercise.</p>
        <StartForm classes={OPEN_CLASSES} />
      </div>
      <div className="start-show" aria-hidden="true">
        <div className="show-page">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`${measurement.pageBase}/${part.page}.webp`} alt="" />
          <span className="spot" style={boxStyle(part.box)} />
        </div>
        <div className="show-chat">
          <div className="teach-top"><Mark size={26} /><span className="page-ref">Page {part.page}</span></div>
          <b>{part.title}</b>
          <p>{part.en[1]}</p>
        </div>
      </div>
    </main>
  );
}
