const fs = require('fs');

const filesToDelete = [
  '10-DAY-92.md',
  '11-DAY-90-CONTINUED.md',
  '12-DAY-90-CONTINUED.md',
  '13-DAY-88-CONTINUED.md',
  '14-DAY-70.md',
  '14-DAY-88.md',
  '15-DAY-87-CONTINUED.md',
  '16-DAY-50.md',
  '17-DAY-40.md',
  '17-DAY-84.md',
  '19-DAY-30.md',
  '21-DAY-15.md',
  '23-DAY-9.md',
  '25-DAY-7.md',
  '27-DAY-5.md',
  'PREFACE.md',
  'soul.md',
  'tracker.md',
  'book.yml',
  'tracker.yml',
  'home-swallow-2026-11-29--got-it-short-page-silent.md',
  'home-swallow-2026-11-29-absolutely-this-is-the-re.md',
  'home-swallow-2026-11-29-bb-baby-ok-ok-let-me-do-t.md',
  'home-swallow-2026-11-29-committing-next-page-savi.md',
  'home-swallow-2026-11-29-correct-writing-one-massi.md',
  'home-swallow-2026-11-29-executing-reading-soul-an.md',
  'home-swallow-2026-11-29-file-a1-coming-soon-tour-.md',
  'home-swallow-2026-11-29-file-aa-book-01-page-01-m.md',
  'home-swallow-2026-11-29-file-aa-book-02-page-02-m.md',
  'home-swallow-2026-11-29-file-aa-book-03-page-03-m.md',
  'home-swallow-2026-11-29-file-aa-book-05-page-05-m.md',
  'home-swallow-2026-11-29-file-aa-book-06-page-06-m.md',
  'home-swallow-2026-11-29-file-aa-book-b01-page-01-.md',
  'home-swallow-2026-11-29-file-aa-book-b01-page-02-.md',
  'home-swallow-2026-11-29-file-aa-book-b01-page-03-.md',
  'home-swallow-2026-11-29-file-aa-book-...md'
];

let deleted = 0;
let failed = 0;

filesToDelete.forEach(f => {
  try {
    if (fs.existsSync(f)) {
      fs.unlinkSync(f);
      console.log(`✓ DELETED: ${f}`);
      deleted++;
    } else {
      console.log(`✗ NOT FOUND: ${f}`);
    }
  } catch(e) {
    console.log(`✗ FAILED: ${f} - ${e.message}`);
    failed++;
  }
});

console.log(`\n=== DELETION COMPLETE ===`);
console.log(`DELETED: ${deleted}`);
console.log(`FAILED: ${failed}`);
