import img1 from "../img/image copy.png";
import img2 from "../img/image copy 2.png";
import img3 from "../img/image copy 3.png";
import img4 from "../img/image copy 4.png";
import img5 from "../img/image copy 5.png";
import img6 from "../img/image copy 6.png";
import img7 from "../img/image copy 7.png";
import img8 from "../img/image copy 8.png";
import img9 from "../img/image copy 9.png";
import img10 from "../img/image copy 10.png";
import img11 from "../img/image copy 11.png";
import img12 from "../img/image copy 12.png";
import img13 from "../img/image copy 13.png";
import img14 from "../img/image copy 14.png";
import img15 from "../img/image copy 15.png";
import img16 from "../img/image copy 16.png";
import img17 from "../img/image copy 17.png";
import img18 from "../img/image copy 18.png";
import img19 from "../img/image copy 19.png";
import img20 from "../img/image copy 20.png";
import img21 from "../img/image copy 21.png";
import img22 from "../img/image copy 22.png";
import img23 from "../img/image copy 23.png";
import img24 from "../img/image copy 24.png";
import img25 from "../img/image copy 25.png";
import img26 from "../img/image copy 26.png";
import img27 from "../img/image copy 27.png";
import img28 from "../img/image copy 28.png";
import img29 from "../img/image copy 29.png";
import img30 from "../img/image copy 30.png";
import img31 from "../img/image.png";

export const MEME_COLLECTION = [
  { id: "sticker-01", src: img1, name: "Sticker 01" },
  { id: "sticker-02", src: img2, name: "Sticker 02" },
  { id: "sticker-03", src: img3, name: "Sticker 03" },
  { id: "sticker-04", src: img4, name: "Sticker 04" },
  { id: "sticker-05", src: img5, name: "Sticker 05" },
  { id: "sticker-06", src: img6, name: "Sticker 06" },
  { id: "sticker-07", src: img7, name: "Sticker 07" },
  { id: "sticker-08", src: img8, name: "Sticker 08" },
  { id: "sticker-09", src: img9, name: "Sticker 09" },
  { id: "sticker-10", src: img10, name: "Sticker 10" },
  { id: "sticker-11", src: img11, name: "Sticker 11" },
  { id: "sticker-12", src: img12, name: "Sticker 12" },
  { id: "sticker-13", src: img13, name: "Sticker 13" },
  { id: "sticker-14", src: img14, name: "Sticker 14" },
  { id: "sticker-15", src: img15, name: "Sticker 15" },
  { id: "sticker-16", src: img16, name: "Sticker 16" },
  { id: "sticker-17", src: img17, name: "Sticker 17" },
  { id: "sticker-18", src: img18, name: "Sticker 18" },
  { id: "sticker-19", src: img19, name: "Sticker 19" },
  { id: "sticker-20", src: img20, name: "Sticker 20" },
  { id: "sticker-21", src: img21, name: "Sticker 21" },
  { id: "sticker-22", src: img22, name: "Sticker 22" },
  { id: "sticker-23", src: img23, name: "Sticker 23" },
  { id: "sticker-24", src: img24, name: "Sticker 24" },
  { id: "sticker-25", src: img25, name: "Sticker 25" },
  { id: "sticker-26", src: img26, name: "Sticker 26" },
  { id: "sticker-27", src: img27, name: "Sticker 27" },
  { id: "sticker-28", src: img28, name: "Sticker 28" },
  { id: "sticker-29", src: img29, name: "Sticker 29" },
  { id: "sticker-30", src: img30, name: "Sticker 30" },
  { id: "sticker-31", src: img31, name: "Sticker 31" },
];

export const pickRandomSticker = (excludeId = null) => {
  const pool = excludeId
    ? MEME_COLLECTION.filter((item) => item.id !== excludeId)
    : MEME_COLLECTION;
  const source = pool.length > 0 ? pool : MEME_COLLECTION;
  return source[Math.floor(Math.random() * source.length)];
};
