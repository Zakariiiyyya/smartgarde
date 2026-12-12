export type Prediction = { label: string; score: number };

const CROPS: [RegExp, string][] = [
  [/apple/, "Яблоня"], [/blueberry/, "Голубика"], [/cherry/, "Вишня"], [/corn|maize/, "Кукуруза"], [/grape/, "Виноград"],
  [/orange|citrus/, "Апельсин"], [/peach/, "Персик"], [/pepper/, "Перец"], [/potato/, "Картофель"], [/raspberry/, "Малина"],
  [/soybean/, "Соя"], [/squash/, "Кабачок/тыква"], [/strawberry/, "Клубника"], [/tomato/, "Томат"],
];
export const CROP_NAMES = CROPS.map((c) => c[1].toLowerCase());

const FUNGUS = "Удалите поражённые листья, не мочите листву при поливе, улучшите проветривание. При распространении используйте фунгицид по инструкции.";
const VIRUS = "Вирусы не лечатся: изолируйте растение и боритесь с насекомыми-переносчиками.";
const BACT = "Удалите поражённые части, продезинфицируйте инструмент, не опрыскивайте листья водой.";
const SICK: [RegExp, string, string][] = [
  [/healthy/, "здоровое растение", "Признаков болезни не видно. Продолжайте обычный уход."],
  [/mosaic/, "вирус мозаики", VIRUS], [/curl/, "вирус жёлтого скручивания листьев", VIRUS],
  [/greening|huanglongbing/, "позеленение цитрусовых", VIRUS], [/bacterial/, "бактериальная пятнистость", BACT],
  [/mite/, "паутинный клещ", "Промойте листья, изолируйте растение, при сильном заражении используйте акарицид."],
  [/scab/, "парша", FUNGUS], [/black rot/, "чёрная гниль", FUNGUS], [/rust/, "ржавчина", FUNGUS], [/mildew/, "мучнистая роса", FUNGUS],
  [/early blight/, "альтернариоз", FUNGUS], [/late blight/, "фитофтороз", FUNGUS], [/northern leaf blight/, "гельминтоспориоз", FUNGUS],
  [/leaf mold/, "бурая пятнистость (кладоспориоз)", FUNGUS], [/septoria/, "септориоз", FUNGUS], [/target spot/, "мишеневидная пятнистость", FUNGUS],
  [/esca|measles/, "эска винограда", FUNGUS], [/scorch/, "ожог листьев", FUNGUS], [/spot|blight/, "пятнистость листьев", FUNGUS],
];

export function translate(label: string): { name: string; tip: string } {
  const l = label.toLowerCase().replace(/_+/g, " ");
  const c = CROPS.find((x) => x[0].test(l)), s = SICK.find((x) => x[0].test(l));
  return c && s ? { name: `${c[1]}: ${s[1]}`, tip: s[2] } : { name: label, tip: "" };
}
