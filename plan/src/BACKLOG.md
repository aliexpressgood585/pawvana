# Backlog

## Big push (25-26 December 2026, until 26/12 18:00 Israel time)
Done and tested in a browser:
- [x] Window "checks and drawings" (`lab.js`): fault hunter with repair, will it get in, morning at home, Shabbat, sun, noise and smell, electricity, drawing set (PDF, DXF, IFC), price of regret, taste for two, wall photos.
- [x] Client notes, choices and signature, back to the office in a link (`reply.js`).
Open, in this order:
- [x] Centimetres in every field, with a switch (`units.js`).
- [x] Office habits learned from saved projects (`habits.js`), comparison with an earlier version.
- [x] Sun by city and date in the tour (`day` in `sunny.js`). Plumbing sheet (`plumb.js`).
- [x] Missing catalogue pieces.
- [x] Nearest RAL shade (`ral.js`), house passport for the client (`passport.js`).
- [x] IFC import from Revit and ArchiCAD (`ifcread.js`), tried on three public Revit models.
- [x] AR: a USDZ file for iPhone (`ar.js`), opened with the official USD library, not yet on a real iPhone.
- [x] Writing on scans: room names and sizes (`ocr.js`), so the scale of a scan is found without asking. 24 of 28 test scans; the four with letters of 8 pixels still ask for the width.
- [x] Confidence of each wall that was read, with reasons (`trust.js`).
- [x] Slanted walls in scans (`slant.js`): ten drawn plans, all rooms closed, angles within a degree.
- [x] Walls at an angle in a PDF without layers, with their doors and windows (`angled` in `reader.js`): twenty drawn files, all rooms closed.
- [x] Two flats on one floor: furniture may come in by another outer door. Switches never behind a bed. Doors that open outwards are no longer reported.
- [ ] Curved walls in scans.

## Next
1. See the big push above.
3. (done)
4. Paint codes for walls, and materials of the office's own beyond flooring.
5. (done)
6. Lamp and plant from a photo come out flat (`photo.js`). A cabinet can be divided into a real one (`divide.js`).
   Try `findgrid.js` on real renders from the office.
7. Video, booklet and quantities for all floors together; a view from above with the floors stacked.

## Before selling
- LibreDWG (`../dwg`) is GPL-3.0: legal check, or replace it.
- Try on real client plans, on a real iPhone and Android phone, and open the quantities file in Excel.
- Accounts and payment were left out on purpose, for later.
