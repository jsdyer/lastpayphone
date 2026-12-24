import {
  $,
  el,
  put,
  fmt,
  action,
  modes,
  param,
  save,
  open,
  historyBars,
  play,
} from "./ui.mjs";
import { wall } from "./model.mjs";
open((rows) => {
  const years = rows.map((r) => r[0]),
    first = years[0],
    last = years.at(-1);
  let year = param("year", years, first),
    mode = param("mode", ["count", "revenue"], "count");
  const phones = Array.from({ length: 100 }, () => {
    const img = el("img", null, $("wall"));
    img.src = "./icon.svg";
    img.alt = "";
    return img;
  });
  const slider = $("year");
  slider.min = first;
  slider.max = last;
  function choose(y) {
    year = y;
    render();
  }
  function change(m) {
    mode = m;
    put("answer", "");
    question();
    render();
  }
  const stop = play($("play"), first, last, () => year, choose, 710);
  slider.oninput = () => {
    stop();
    choose(+slider.value);
  };
  function question() {
    $("guessbox").hidden = false;
    const count = mode === "count";
    put(
      "question",
      count
        ? "For every 100 phones in " +
            first +
            ", how many were reported in " +
            last +
            "?"
        : "For every $100 earned per phone in " +
            first +
            ", how much was earned in " +
            last +
            "?",
    );
    const correct = wall(rows, last, mode).lit;
    $("guesses").replaceChildren();
    for (const n of [correct - 9, correct, correct + 18, correct + 40]) {
      action($("guesses"), (count ? "" : "$") + n, () => {
        stop();
        $("guessbox").hidden = true;
        put(
          "answer",
          (n === correct ? "Right! " : "Your guess was " + n + ". ") +
            (count
              ? correct + " phones per 100."
              : "About $" + correct + " per $100.") +
            " See the " +
            last +
            " figures below.",
        );
        choose(last);
      });
    }
  }
  $("reset").onclick = () => {
    stop();
    year = first;
    change(mode === "count" ? "revenue" : "count");
  };
  function render() {
    const { row, value, lit, key } = wall(rows, year, mode),
      count = mode === "count";
    const format = (n) => (count ? fmt(n) : "$" + fmt(n, 2));
    phones.forEach((im, i) => im.classList.toggle("off", i >= lit));
    put("wallTitle", count ? lit + " of 100 phones" : "$" + lit + " of $100");
    put(
      "caption",
      count
        ? "Each lit icon is about 1% of the " + first + " total."
        : "The icons now show revenue per phone as a share of " +
            first +
            " revenue per phone.",
    );
    put("total", format(value));
    put("era", year);
    put(
      "label",
      (count ? "Reported phones" : "Annual revenue per phone") + " in " + year,
    );
    slider.value = year;
    modes(mode, (m) => {
      stop();
      change(m);
    });
    const list = $("details");
    list.replaceChildren();
    for (const [label, n] of [
      ["per 1,000 households", fmt(row[2], 1)],
      ["coin-operated", fmt(row[3], 1) + "%"],
      ["TTY equipped", fmt(row[4], 1) + "%"],
      ["total revenue", "$" + fmt(row[6], 1) + "M"],
    ]) {
      const p = el("p", null, list);
      el("strong", n, p);
      p.append(label);
    }
    put(
      "trend",
      (count ? "Phones" : "Revenue per phone") + " · " + first + "–" + last,
    );
    historyBars(
      years,
      rows.map((r) => r[key]),
      year,
      (y) => {
        stop();
        choose(y);
      },
      count ? "phones" : "per phone",
      format,
    );
    save({ year, mode });
  }
  question();
  render();
});
