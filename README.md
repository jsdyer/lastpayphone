# Last Payphone

[Open the interactive example](https://coolcode.ca/lastpayphone/#year=2019&mode=count)

For every 100 payphones in 2013, how many did the big phone companies report in 2025? Make a guess, then play the timeline.

<!-- coolcode:guide -->
Start in 2013 and make a guess. In 2019 the large incumbents reported 31,484 phones, about 37 per 100 in the opening year. Switch to revenue per phone to compare annual dollars on the same wall.
<!-- /coolcode:guide -->

## Sources and interpretation

[CRTC](https://crtc.gc.ca/eng/publications/reports/PolicyMonitoring/cmrd.htm) · 2013–2025 · checked 2026-12-24.

- [ZIP of CSV](https://applications.crtc.gc.ca/OpenData/CASP/COMMUNICATION%20MONITORING%20REPORTS/Telecommunications%20Overview/English/open-data-local-ld.zip) · In LLD7.csv compare 2013 and 2025 in rows 5 and 7. Counts are 84,870 and 13,429, with 95.7% coin-operated in 2025. In LLD6.csv read row 5 to find annual revenue per phone of $559.15 and $96.91.

Number of phones and revenue from CRTC tables LLD7 and LLD6. The 2025 count divided by the 2013 count is 13,429 / 84,870, about 15.8%. Equipment totals do not tell us whether a particular booth survived.

The wall divides each year's count by the 2013 count, or annual revenue per phone by the 2013 amount, then rounds to 100 icons. The same providers’ totals cannot identify surviving booths, locations or service status. Revenue is before expenses. CRTC tables LLD7 and LLD6 report totals and averages separately. TTY means teletype capability. Adapted under the Open Government Licence – Canada.

## Expand or customize

1. Add a preset to `scripts/edition.json`, for example `["Another view", "year=2020&mode=revenue"]`. The menu comes from that file. You can also copy the fragment from any valid view. All captured values remain selectable.
2. Run `python3 scripts/import_data.py` to rebuild the JSON and CSV from the dated archive. Add `--check` to compare without writing. Use `python3 scripts/import_data.py --fetch --check` for a voluntary publisher check. The regular build and tests work offline.
3. This is a fixed, reviewed edition. Check the annual release for revised columns. Match by table title and year, since tables move within the ZIP. A changed download fails the hash check before writing. To publish a new edition, save new inputs under a new `archive/YYYY-MM-DD/` folder, keep the previous captures, confirm definitions and units, and review source URLs, hashes, expected fields, ranges, examples and checks before changing the edition date. Review the normalized output against independent source totals and update labels and dates in the page and guide. Earlier editions remain reproducible from Git.
4. Run the checks and inspect the built site. Playwright is only needed for browser tests.

```sh
python3 scripts/import_data.py --check
node --test tests/*.test.mjs
python3 -m unittest discover -s tests -v
python3 scripts/build.py
python3 -m pip install -r tests/browser-requirements.txt
python3 -m playwright install chromium
python3 tests/browser_smoke.py
python3 -m http.server 8000 --directory dist
```

5. Commit reviewed source, tests and data to main. A successful Pages workflow publishes `dist/` on pushes to main. Verify the public example and CSV, then reconcile the [CoolCode lifecycle](https://github.com/jsdyer/jsdyer.github.io/blob/main/docs/tool-lifecycle.md) including the catalogue, guide and edition review. This project has no scheduled collector.

## Privacy

The initial requests load public assets and shared CoolCode navigation and aggregate counting. The page computes the charts and game locally. The copied URL includes the selected view in its fragment. Guesses are kept in the tab. Following a source link opens the publisher’s site.

By Jeffrey Dyer
